# Disaster Management and Alert System

## 📌 Project Overview

The Disaster Management and Alert System is a web-based application designed to improve disaster response coordination by connecting Citizens, Responders, and Administrators on a single platform.

The system enables real-time emergency alert broadcasting, rescue task management, help request handling, and analytical reporting to support faster decision-making during disaster situations.

---

## 🎯 Objectives

- Provide real-time disaster alerts to citizens.
- Enable citizens to request emergency assistance.
- Allow responders to manage assigned rescue tasks.
- Help administrators coordinate rescue operations.
- Generate reports and analytics for monitoring disaster activities.
- Improve communication and reduce response time during emergencies.

---

## 👥 User Roles

### 1. Citizen
- Register and login.
- View emergency alerts.
- Submit help requests.
- Access disaster-related information.

### 2. Responder
- Login to responder dashboard.
- View assigned rescue tasks.
- Acknowledge emergency alerts.
- Manage and update rescue task status.
- Handle citizen help requests.

### 3. Administrator
- Manage users.
- Create and broadcast emergency alerts.
- Assign rescue tasks to responders.
- Monitor ongoing operations.
- View reports and analytics.

---

## 🏗️ System Architecture

The project follows the MVC (Model-View-Controller) Architecture.

### Model Layer
Contains Entity classes representing database tables.

Examples:
- User
- Disaster
- Alert
- RescueTask
- HelpRequest

### View Layer
Frontend developed using:
- HTML
- CSS
- JavaScript

### Controller Layer
Handles HTTP requests and responses.

### Service Layer
Contains business logic and processing.

### Repository Layer
Handles database interactions using Spring Data JPA.

---

## 🛠️ Technology Stack

| Category | Technology |
|-----------|------------|
| Frontend | HTML5 |
| Styling | CSS3 |
| Client-side Logic | JavaScript |
| Backend | Java |
| Framework | Spring Boot |
| Security | Spring Security |
| Database | MySQL |
| ORM | Spring Data JPA / Hibernate |
| Build Tool | Maven |
| Server | Embedded Tomcat |
| IDE | Visual Studio Code / IntelliJ IDEA |

---

## 📂 Project Structure

```text
src
│
├── main
│   ├── java
│   │   └── com.example.demo
│   │       ├── controller
│   │       ├── dto
│   │       ├── entity
│   │       ├── repository
│   │       ├── security
│   │       ├── service
│   │       └── DemoApplication.java
│   │
│   └── resources
│       ├── static
│       ├── templates
│       └── application.properties
│
└── test
```

---

## 📊 Key Features

### Emergency Alert Management
- Create alerts.
- Broadcast alerts.
- Alert acknowledgment tracking.

### Rescue Task Management
- Assign tasks to responders.
- Track task progress.
- Update rescue task status.

### Help Request Management
- Citizens can raise emergency requests.
- Responders can acknowledge requests.
- Admin can monitor request status.

### Reports & Analytics
- Zone-wise disaster analysis.
- Alert engagement reports.
- Disaster statistics visualization.

---

## 🗄️ Database Modules

### Users
Stores user information and role details.

### Disasters
Stores disaster events and severity levels.

### Alerts
Stores emergency alert information.

### Rescue Tasks
Stores assigned responder tasks.

### Help Requests
Stores citizen emergency assistance requests.

### Reports
Stores disaster response reports and analytics data.

---

## 🔄 System Workflow

1. User registers and logs in.
2. System validates credentials.
3. Role-based dashboard is loaded.
4. Admin creates emergency alerts.
5. Citizens receive alerts.
6. Citizens submit help requests.
7. Admin assigns rescue tasks.
8. Responders manage assigned tasks.
9. Reports and analytics are generated.

---

## 🔐 Security Features

- Spring Security integration.
- Role-based access control.
- Protected endpoints.
- Authentication and authorization.
- Secure database access.

---

## 📈 Reports Dashboard

The reporting module provides:

### Zone-wise Disaster Count
Displays disaster occurrences across regions.

### Alert Engagement Analysis
Shows:
- Acknowledged Alerts
- Pending Alerts

### Visual Charts
- Bar Charts
- Pie Charts

---

## 🚀 Future Enhancements

- GPS-based disaster tracking.
- Real-time notifications.
- AI-based disaster prediction.
- SMS and Email alert integration.
- Mobile application support.
- Live responder location tracking.

---

## ✅ Conclusion

The Disaster Management and Emergency Response System provides a centralized platform for disaster coordination, emergency communication, rescue task management, and citizen assistance. The system improves operational efficiency, response time, and decision-making during disaster situations through role-based access, real-time alerts, and analytical reporting.

---

## 👨‍💻 Developed By

**Chippa Rupasri**

B.Tech – Computer Science and Engineering

Disaster Management and Emergency Response System
