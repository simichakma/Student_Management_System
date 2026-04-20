function getcsrfToken() {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, 10) === ('csrftoken=')) {
                cookieValue = decodeURIComponent(cookie.substring(10));
                break;
            }
        }
    }
    return cookieValue;
}

function showToast(msg, type = "success") {
    const toastEl = $('#toast');
    toastEl.removeClass('text-bg-success text-bg-danger');
    toastEl.addClass(type === 'success' ? 'text-bg-success' : 'text-bg-danger');
    toastEl.find('.toast-body').text(msg);
    new bootstrap.Toast(toastEl[0]).show();
}

function clearErrors(form) {
    form.find('.text-danger').text('');
}
function displayErrors(form, errors) {
    for (const field in errors) {
        form.find(`.${field}_error`).text(errors[field]);
    }
}

function setupRealtimeValidation(form) {
    form.find('input, textarea, select').on('input change', function() {
        $(this).siblings('.text-danger').text('');
    });
}


// -----------------------------
//Add Department
// -----------------------------
$('#addForm').submit(function(e) {
    e.preventDefault();
    const form = $(this);
    clearErrors(form);
    $.ajax({
        url: '/department/add/',
        method: 'POST', 
        headers: {
            'X-CSRFToken': getcsrfToken(),
            'X-Requested-With': 'XMLHttpRequest'
        },
        data: form.serialize(),
        success: function(res) {
            if (res.status === 'success') {
                showToast(res.message, 'success');
                $('#addModal').modal('hide');
                setTimeout(() => location.reload(), 500);
            } else if (res.status === 'error_fields') {
                displayErrors(form, res.errors);
            } else {
                showToast(res.message || 'Something went wrong!', 'danger');
            }
        },
        error: function(xhr) {
            console.error('Add department error', xhr.responseText);
            showToast('Server error!', 'danger');
        }
    });
});
setupRealtimeValidation($('#addForm'));

// -----------------------------
// Edit Department
// -----------------------------
$('#departmentTable').on('click', '.editBtn', function() {
    const btn = $(this);
    const deptId = btn.data('id');
    $('#editForm').data('dept-id', deptId);
    $('#edit_id').val(deptId);
    $('#edit_name').val(btn.data('name'));
    $('#edit_status').val(btn.data('status'));
    clearErrors($('#editForm'));
    new bootstrap.Modal(document.getElementById('editModal')).show();
});

$('#editForm').submit(function(e) {
    e.preventDefault();
    const form = $(this);
    clearErrors(form);
    const deptId = form.data('dept-id');
    if (!deptId) {
        showToast('Department ID not found.', 'danger');
        return;
    }

    $.ajax({
        url: `/department/edit/${deptId}/`,
        method: 'POST',
        headers: {
            'X-CSRFToken': getcsrfToken(),
            'X-Requested-With': 'XMLHttpRequest'
        },
        data: form.serialize(),
        success: function(res) {
            if (res.status === 'success') {
                showToast(res.message, 'success');
                $('#editModal').modal('hide');
                setTimeout(() => location.reload(), 500);
            } else if (res.status === 'error_fields') {
                displayErrors(form, res.errors);
            } else {
                showToast(res.message || 'Something went wrong!', 'danger');
            }
        },
        error: function(xhr) {
            console.error('Edit department error', xhr.responseText);
            showToast('Server error!', 'danger');
        }
    });
});

// -----------------------------
// Delete Department
// -----------------------------
$('#departmentTable').on('click', '.deleteBtn', function() {
    const deptId = $(this).data('id');
    if (confirm('Are you sure you want to delete this department?')) {
        $.ajax({
            url: `/department/delete/${deptId}/`,
            method: 'POST',
            headers: {
                'X-CSRFToken': getcsrfToken(),
                'X-Requested-With': 'XMLHttpRequest'
            },
            data: {csrfmiddlewaretoken: getcsrfToken()},
            success: function(res) {
                if (res.status === 'success') {
                    showToast(res.message, 'success');
                    setTimeout(() => location.reload(), 500);
                }
                else {
                    showToast(res.message || 'Something went wrong!', 'danger');
                }
            },
            error: function(xhr) {
                console.error('Delete department error', xhr.responseText);
                showToast('Server error!', 'danger');
            }
        });
    }
});

// -----------------------------
//update Department
// -----------------------------
function loadDesignation() {
    $.ajax({
        url: '/department/list/',
        method: 'GET',
        headers: {'X-Requested-With': 'XMLHttpRequest'},
        success: function(response) {
            let designations = response.designations;
            let options = '<option value="">Select Department</option>';
            $.each(designations, function(index, d) {
                options += `<option value="${d.dept_id}">${d.dept_name}</option>`;
            });
            $('#edit_department').html(options);
        },
        error: function(xhr) {
            console.log("Error loading departments:", xhr.responseText);
        }
    });

}
    





