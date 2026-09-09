# 🎓 Student Management System (Django)

A web-based Student Management System built with Django that helps manage students, departments, designations, and related operations efficiently. This project is designed for learning purposes and demonstrates CRUD operations, AJAX integration, and structured application design using Django.

---
Live Website:
https://erp1.teamsolutionsbangladesh.com/

## 🚀 Features

* ✅ Add, update, delete, and view students
* ✅ Department management system
* ✅ Designation management with department relation
* ✅ Dynamic dropdown (Department → Designation) using AJAX
* ✅ Clean and responsive UI (Bootstrap)
* ✅ MySQL database integration
* ✅ CSRF protection and form validation
* ✅ Organized Django app structure

---

## 🛠️ Technologies Used

* **Backend:** Django (Python)
* **Frontend:** HTML, CSS, Bootstrap, JavaScript, jQuery (AJAX)
* **Database:** MySQL
* **Version Control:** Git & GitHub

---

## 📂 Project Structure

```
student_management/
│── student/
│── department/
│── designation/
│── templates/
│── static/
│── manage.py
│── db.sqlite3 / MySQL DB
```

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally:

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/student-management-system.git
cd student-management-system
```

### 2️⃣ Create virtual environment

```bash
python -m venv venv
venv\Scripts\activate   # Windows
```

### 3️⃣ Install dependencies

```bash
pip install -r requirements.txt
```

### 4️⃣ Configure Database

* Update `settings.py` with your MySQL credentials

### 5️⃣ Run migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 6️⃣ Run the server

```bash
python manage.py runserver
```

Open browser:

```
http://127.0.0.1:8000/
```

---

## 🔄 API / AJAX Example

Dynamic designation loading based on department:

```javascript
$.ajax({
    url: '/department/update/',
    method: 'GET',
    success: function(response) {
        // Load designation dynamically
    }
});
```

---

## 📸 Screenshots

(Add screenshots here if you want — UI, forms, tables)

---

## 🧠 Learning Highlights

* Django Models & Relationships
* AJAX integration with Django
* CRUD operations
* Template rendering
* Database design (Department → Designation → Student)
