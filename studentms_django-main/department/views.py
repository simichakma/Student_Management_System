from django.http import JsonResponse
from django.shortcuts import render, redirect, get_object_or_404
from .models import Department


def is_ajax(request):
    return request.headers.get('x-requested-with') == 'XMLHttpRequest'


def department_list(request):
    departments = Department.objects.all()

    return render(request, 'department/department.html', {
        'departments': departments
    })


# Add department
def department_add(request):
    if request.method == 'POST':
        name   = request.POST.get('name', '').strip()
        status = int(request.POST.get('status', 1))

        if name:
            Department.objects.create(
                name=name,
                created_by='Admin',
                status=status,
            )
            if is_ajax(request):
                return JsonResponse({'status': 'success', 'message': 'Department added successfully!'})
            return redirect('department_list')

        if is_ajax(request):
            return JsonResponse({'status': 'error_fields', 'errors': {'name': 'Name is required'}})
        return redirect('department_list')

    return redirect('department_list')


# Edit department
def department_edit(request, id):
    dept = get_object_or_404(Department, id=id)

    if request.method == 'POST':
        dept.name   = request.POST.get('name', dept.name).strip()
        dept.status = int(request.POST.get('status', dept.status))
        dept.save()
        if is_ajax(request):
            return JsonResponse({'status': 'success', 'message': 'Department updated successfully!'})
        return redirect('department_list')

    return redirect('department_list')


# Delete department
def department_delete(request, id):
    dept = get_object_or_404(Department, id=id)
    dept.delete()
    if is_ajax(request):
        return JsonResponse({'status': 'success', 'message': 'Department deleted successfully!'})
    return redirect('department_list')
# update department
def update_department(request, id):
    dept = get_object_or_404(Department, id=id)

    if request.method == 'POST':
        dept.name   = request.POST.get('name', dept.name).strip()
        dept.status = int(request.POST.get('status', dept.status))
        dept.save()
        return redirect('department_list')

    return redirect('department_list')
