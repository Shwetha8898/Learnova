
# Learnova – E-Learning and Student Management System

**Learn. Connect. Grow.**

Learnova is an integrated e-learning and student management system designed to provide a centralized digital platform for students, professors, and administrators. It aims to simplify academic activities by bringing course management, learning resources, assessments, and student administration together in one place.

## About the Project

Learnova provides a common platform where students can access learning materials and courses, professors can manage academic content, and administrators can oversee platform activities.

The system aims to make the learning process more accessible, organized, and efficient through a user-friendly interface.

## User Roles

### 1. Students

- Register and log in to the platform.
- Access available courses and learning materials.
- Retrieve academic resources.
- Participate in assessments.
- View relevant academic information.

### 2. Professors

- Manage course-related information.
- Upload and manage learning resources.
- Manage student-related academic activities.
- Create and manage assessments.

### 3. Administrators

- Manage student and professor information.
- Manage courses and platform activities.
- Oversee the overall system.

## Key Features

- User registration and authentication.
- Email-based OTP verification.
- Course management.
- Student information management.
- Professor management.
- Assessment management.
- Centralized academic information.
- Database integration.

## Technology Stack

| Category          | Technologies                 |
| ----------------- | ---------------------------- |
| Frontend          | HTML, CSS, JavaScript, React |
| Backend           | Node.js, Express.js          |
| Database          | MySQL / MariaDB              |
| Authentication    | Express Session, bcrypt      |
| Email Service     | Nodemailer                   |
| Development Tools | Visual Studio Code, Git, GitHub |

## Project Structure

```text
Learnova/
│
├── server.js
├── open-browser.js
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
│
├── HTML Pages/
│   ├── index.html
│   ├── page-login.html
│   ├── page-register.html
│   └── otp.html
│
├── CSS/
├── JavaScript/
├── Images/
│
└── Chat Application/
    ├── React frontend
    └── package.json
```

## Installation and Setup

### Prerequisites

Make sure the following software is installed:

- Node.js
- npm
- MySQL or MariaDB
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Learnova.git
```

### 2. Navigate to the Project Directory

```bash
cd Learnova
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root and configure the required database and email credentials.

```env
DB_HOST=127.0.0.1
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=details
DB_PORT=3305

EMAIL_USER=your_email_address
EMAIL_PASS=your_email_app_password
```

**Note:** Keep your `.env` file private. Do not upload it to GitHub.

### 5. Configure the Database

- Start the MySQL or MariaDB server.
- Create a database named `details`.
- Create the required tables.
- Configure the database connection in the application.

### 6. Run the Application

```bash
npm start
```

The application runs locally at:

- Main Application: http://localhost:8081
- Chat Application: http://localhost:8080

## Future Enhancements

- Online attendance management.
- Student performance tracking.
- Course progress monitoring.
- Notifications and announcements.
- Advanced reporting and analytics.
- Improved dashboards for students, professors, and administrators.

## Project Objective

The main objective of Learnova is to develop a unified digital learning environment that simplifies academic management and improves interaction among students, professors, and administrators.

## Author

Developed as an academic project.

## License

This project is intended for educational and learning purposes.
