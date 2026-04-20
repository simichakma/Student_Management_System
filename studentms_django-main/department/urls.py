from django.urls import path
from . import views

urlpatterns = [
    path('list/',    views.department_list,   name='department_list'),
    path('add/',     views.department_add,    name='department_add'),
    path('edit/<int:id>/',   views.department_edit,   name='department_edit'),
    path('delete/<int:id>/', views.department_delete, name='department_delete'),
    path('update/<int:id>/', views.update_department, name='update_department'),
]