// ── LOAD LIST ─────────────────────────────────────────
function loadDepartments() {
  $.ajax({
    url: '/designations/get-departments/',
    type: 'GET',
    success: function(response) {
      let departments = 'response.departments';
      let select = $('#dept_select');
      select.empty();
      select.append('<option value="">-- Select Department --</option>');
      response.departments.forEach(d => {
        select.append(`<option value="${d.id}">${d.name}</option>`);
      });

      if (response.departments.length > 0) {
        const firstDepartmentId = response.departments[0].id;
        select.val(firstDepartmentId).trigger('change');
      }

    },
    error: function() {
      alert('Failed to load departments');
    }
  });

};

$(document).ready(function() {
  loadDepartments();
});



//       res.departments.forEach(d => {
//         departments += `
//           <tr id="row_${d.id}">
//             <td>${d.id}</td>
//             <td>${d.name}</td>
//             <td>${d.status == 1 ? 'Active' : 'Inactive'}</td>
//             <td>${d.created_at}</td>
//             <td>
//               <button onclick="editDepartment(${d.id}, '${d.name}')">Edit</button>
//               <button onclick="deleteDepartment(${d.id})">Delete</button>
//             </td>
//           </tr>`;
//       });
//       $('#dept_body').html(rows);
//     },
//     error: function() {
//       alert('Failed to load departments');
//     }
//   });
// }


// // ── ADD ───────────────────────────────────────────────
// function addDepartment() {
//   let name = $('#dept_name').val().trim();
//   if (!name) return alert('Enter department name');

//   $.ajax({
//     url: '/department/add/',
//     type: 'POST',
//     data: {
//       name: name,
//       created_by: 'Admin',
//       status: 1
//     },
//     success: function(res) {
//       if (res.status === 'success') {
//         $('#dept_name').val('');
//         loadDepartments();
//       } else {
//         alert('Failed: ' + res.message);
//       }
//     },
//     error: function() {
//       alert('Something went wrong');
//     }
//   });
// }


// // ── EDIT ──────────────────────────────────────────────
// function editDepartment(id, currentName) {
//   let newName = prompt('Edit Department Name:', currentName);
//   if (!newName || !newName.trim()) return;

//   $.ajax({
//     url: `/department/edit/${id}/`,
//     type: 'POST',
//     data: {
//       name: newName.trim(),
//       status: 1
//     },
//     success: function(res) {
//       if (res.status === 'updated') {
//         loadDepartments();
//       } else {
//         alert('Failed: ' + res.message);
//       }
//     },
//     error: function() {
//       alert('Something went wrong');
//     }
//   });
// }


// // ── DELETE ────────────────────────────────────────────
// function deleteDepartment(id) {
//   if (!confirm('Delete this department?')) return;

//   $.ajax({
//     url: `/department/delete/${id}/`,
//     type: 'POST',
//     success: function(res) {
//       if (res.status === 'deleted') {
//         $(`#row_${id}`).remove();
//       } else {
//         alert('Failed: ' + res.message);
//       }
//     },
//     error: function() {
//       alert('Something went wrong');
//     }
//   });
// }


// // ── ON PAGE LOAD ──────────────────────────────────────
// $(document).ready(function() {
//   loadDepartments();
// });