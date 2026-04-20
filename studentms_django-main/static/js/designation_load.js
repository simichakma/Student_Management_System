$(document).on("click", ".desig-row", function() {
    $("#desig_id").val($(this).data("id"));
    $("#name").val($(this).data("name"));
    $("#created_by").val($(this).data("created_by"));
    $("#status").val($(this).data("status"));
});

function loadDesignation() {
   $.ajax({
        url: '/designation/list/',
        method: 'GET',
        headers: {'X-Requested-With': 'XMLHttpRequest'},

        success: function(response) {
            let designations = response.designations;
            let tbody = '';

            $.each(designations, function(index, d) {
            tbody +=`
            <tr class="desig-row"
                data-id="${d.desig_id}"
                data-name="${d.desig_name}"
                data-dept_id="${d.dept_name}"
                data-status="${d.desig_status}">

                <td>${index + 1}</td>
                <td>${d.desig_id}</td>
                <td>${d.desig_name}</td>
                <td>${d.dept_name || ''}</td>
                <td>
                    <span class="badge ${d.desig_status == 1 ? 'bg-success' : 'bg-danger'}">
                        ${d.desig_status == 1 ? 'Active' : 'Inactive'}
                    </span>
                    <div class="mt-2">
                        <a href="/designation/edit/${d.desig_id}/" class="btn btn-sm btn-warning me-1">Edit</a>
                        <button type="button" class="btn btn-sm btn-danger" onclick="deleteDesignation(${d.desig_id})">Delete</button>
                    </div>
                </td>
            </tr>
        `;

        });

        $('#designationTableBody').html(tbody);

        },

        error: function() {
            alert("Failed to load designation");
        }
    });

}

function deleteDesignation(id) {
    if (confirm('Are you sure you want to delete this designation?')) {
        $.ajax({
            url: `/designation/delete/${id}/`,
            method: 'POST',
            success: function(response) {
                alert(response.message || 'Deleted successfully');
                loadDesignation(); // Refresh the list after deletion
            },
            error: function() {
                alert("Failed to delete designation");
            }
        });
    }
}

$(document).ready(function () {
    loadDesignation();
});