# Smart Task Manager

A modern Full Stack CRUD Application developed using:

* React.js
* FastAPI
* PostgreSQL
* Axios
* SQLAlchemy

---

# Features

 Role Based Login Authentication
 Admin & User Dashboard
 CRUD Operations
 PostgreSQL Database Integration
 Task Status Management
 Dashboard Statistics
 Responsive UI/UX
 FastAPI Backend APIs
 React Frontend

---

# Technologies Used

## Frontend

* React.js
* Axios
* JavaScript
* HTML
* CSS

## Backend

* FastAPI
* SQLAlchemy
* Pydantic
* Uvicorn

## Database

* PostgreSQL

---

# Project Architecture


React Frontend
      ↓
Axios API Calls
      ↓
FastAPI Backend
      ↓
PostgreSQL Database




# Login Credentials

## Admin Login

```text
Username: admin
Password: 1234
```

## User Login

```text
Username: user
Password: 1234
```

---

# Dashboard Features

* Total Tasks
* Completed Tasks
* Pending Tasks
* Task Status Toggle
* Admin Dashboard
* User Dashboard

---

# Installation Guide

## Clone Repository

```bash
git clone https://github.com/sivadhanushreddy1234-hue/smart-task-manager.git
```

---

# Backend Setup

## Navigate to backend folder

```bash
cd backend
```

## Install Python Packages

```bash
pip install fastapi uvicorn sqlalchemy psycopg2-binary pydantic
```

## Run Backend Server

```bash
python -m uvicorn main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

## Navigate to frontend folder

```bash
cd frontend
```

## Install Node Modules

```bash
npm install
```

## Run Frontend

```bash
npm start
```

Frontend URL:

```text
http://localhost:3000
```

---

# Database Setup

## PostgreSQL Database Name

```text
taskdb
```

## Update Database Password in database.py

```python
DATABASE_URL = "postgresql://postgres:YOUR_PASSWORD@localhost/taskdb"
```

---

# API Endpoints

| Method | Endpoint    | Description     |
| ------ | ----------- | --------------- |
| GET    | /tasks      | Get all tasks   |
| POST   | /tasks      | Create new task |
| DELETE | /tasks/{id} | Delete task     |

---

# Future Improvements

* JWT Authentication
* Real Database Users
* Password Encryption
* Pie Charts
* Notifications
* Task Deadlines
* Mobile Responsive Design
* AI Integration

---

# Author

Dhanush Reddy

Sri Sairam College of Engineering

---

# GitHub Repository

[https://github.com/sivadhanushreddy1234-hue/smart-task-manager](https://github.com/sivadhanushreddy1234-hue/smart-task-manager)
