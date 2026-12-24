# \# LearnShare – Free Education and Skill-Sharing Platform

# 

# LearnShare is a web-based educational platform that allows students and teachers to share knowledge, access learning resources, communicate, and develop new skills.

# 

# The platform supports three roles: Student, Teacher, and Admin.

# 

# \## 1. Project Objectives

# 

# \- Provide accessible learning resources.

# \- Support student-teacher communication.

# \- Enable structured online learning.

# \- Encourage knowledge sharing.

# \- Track course progress and achievements.

# \- Support quality education and reduced inequalities.

# 

# \## 2. Technologies Used

# 

# \*\*Frontend:\*\* React.js, JavaScript, HTML5, CSS3, Vite

# 

# \*\*Backend:\*\* Node.js, Express.js, REST API, JWT Authentication

# 

# \*\*Database:\*\* MongoDB, Mongoose

# 

# \*\*Additional Tools:\*\* QR Code Generator and Scanner, optional OpenAI API integration, Multer for file uploads.

# 

# \## 3. Main Features

# 

# \### Student

# \- Register and log in.

# \- Browse and enroll in courses.

# \- Access lessons and track learning progress.

# \- Download approved learning resources.

# \- Attempt quizzes and view results.

# \- Ask doubts and communicate with teachers.

# \- Bookmark useful resources.

# \- Receive notifications.

# \- Generate course certificates after completion.

# \- Update profile and submit feedback.

# \- Use the AI chatbot and QR tools.

# 

# \### Teacher

# \- Manage courses and lessons.

# \- Upload learning resources.

# \- Create and manage quizzes.

# \- View and answer student doubts.

# \- Communicate with students.

# \- Track teaching courses.

# 

# \### Admin

# \- View dashboard statistics.

# \- Manage users.

# \- Moderate courses and resources.

# \- Approve or reject resource submissions.

# 

# \## 4. System Requirements

# 

# \- Node.js 20.19+ or 22.12+

# \- MongoDB Community Server

# \- npm

# \- Modern web browser

# \- Internet connection for optional external services

# 

# \## 5. Installation and Setup

# 

# \### Step 1: Start MongoDB

# 

# If MongoDB is installed as a Windows service, check its status:

# 

# ```powershell

# Get-Service MongoDB

# ```

# 

# If the service is stopped, start it:

# 

# ```powershell

# Start-Service MongoDB

# ```

# 

# Default database connection:

# 

# `mongodb://127.0.0.1:27017/learnshare\_db`

# 

# \### Step 2: Configure the Backend

# 

# Open PowerShell in the project root:

# 

# ```powershell

# cd backend

# ```

# 

# If `.env` does not exist, create it using `.env.example`:

# 

# ```powershell

# Copy-Item .env.example .env

# ```

# 

# Configure the required environment variables, including a secure JWT secret and MongoDB connection string.

# 

# Install dependencies and start the backend:

# 

# ```powershell

# npm install

# npm run dev

# ```

# 

# Backend URL: `http://localhost:5000`

# 

# Health check: `http://localhost:5000/api/health`

# 

# \### Step 3: Configure the Frontend

# 

# Open a second PowerShell terminal in the project root:

# 

# ```powershell

# cd frontend

# ```

# 

# If `.env` does not exist, create it using `.env.example`:

# 

# ```powershell

# Copy-Item .env.example .env

# ```

# 

# Install dependencies and start the frontend:

# 

# ```powershell

# npm install

# npm run dev

# ```

# 

# Open `http://localhost:5173` in your browser.

# 

# \## 6. Database Configuration

# 

# LearnShare uses MongoDB with Mongoose.

# 

# Default database name: `learnshare\_db`.

# 

# Collections are created automatically when records are inserted. This MongoDB database is separate from the older MySQL version. Existing MySQL data is not automatically migrated.

# 

# \## 7. Admin Account Setup

# 

# Public registration supports Student and Teacher roles.

# 

# To create an administrator:

# 

# 1\. Register a normal account.

# 2\. Open MongoDB Shell.

# 3\. Select the database:

# 

# ```javascript

# use learnshare\_db

# ```

# 

# 4\. Update the registered account's role:

# 

# ```javascript

# db.users.updateOne(

# &#x20; { email: "your-email@example.com" },

# &#x20; { $set: { role: "admin" } }

# )

# ```

# 

# 5\. Replace the example email with the registered account email.

# 6\. Log out and log in again.

# 

# \## 8. Optional AI Chatbot Configuration

# 

# The chatbot can use the OpenAI API.

# 

# Configure these variables in `backend/.env`:

# 

# ```env

# AI\_MODEL=gpt-4o-mini

# OPENAI\_API\_KEY=your\_actual\_api\_key

# ```

# 

# Keep your API key private. Never expose it in frontend code or commit it to GitHub.

# 

# Without a valid API key, the chatbot may display a setup message instead of generating AI answers.

# 

# \## 9. File Uploads

# 

# Uploaded resources are stored in:

# 

# `backend/uploads/`

# 

# The upload system supports PDF, DOC, DOCX, PPT, PPTX, MP4, TXT, PNG and JPG/JPEG files.

# 

# Maximum upload size: 15 MB.

# 

# Teacher uploads require administrator approval before students can access them.

# 

# \## 10. Course Progress and Certificates

# 

# \- Students can enroll in available courses.

# \- Lesson completion is stored in MongoDB.

# \- Course progress is calculated from completed lessons.

# \- Certificates are issued after all lessons are completed.

# \- Certificates can be printed or saved as PDF.

# 

# \## 11. Security

# 

# \- JWT-based authentication.

# \- Password hashing.

# \- Role-based access control.

# \- Protected API routes.

# \- Restricted administrative operations.

# \- File upload validation.

# 

# \## 12. Running the Project

# 

# Keep two PowerShell terminals open.

# 

# \*\*Terminal 1 – Backend:\*\*

# 

# ```powershell

# cd backend

# npm run dev

# ```

# 

# \*\*Terminal 2 – Frontend:\*\*

# 

# ```powershell

# cd frontend

# npm run dev

# ```

# 

# Open `http://localhost:5173`.

# 

# \## 13. Production Build

# 

# To create the frontend production build:

# 

# ```powershell

# cd frontend

# npm run build

# ```

# 

# The generated production files are stored in `frontend/dist/`.

# 

# \## 14. Project Impact and Sustainable Development Goals

# 

# LearnShare supports:

# 

# \- SDG 4 – Quality Education

# \- SDG 10 – Reduced Inequalities

# \- SDG 9 – Industry, Innovation and Infrastructure

# 

# The platform aims to make learning resources and skill development more accessible.

# 

# \## 15. Conclusion

# 

# LearnShare brings courses, learning resources, quizzes, doubt solving, teacher communication and progress tracking together in one educational platform.

# 

# It provides a shared environment where students can learn, teachers can guide, and administrators can manage the learning community.

