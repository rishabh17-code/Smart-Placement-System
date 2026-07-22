#  Smart Placement System

A centralized, full-stack recruitment platform designed to automate and streamline campus placement activities. 
The traditional college placement process is often manual and scattered across emails, spreadsheets, and notice boards.
This system provides a unified portal where students can track opportunities, recruiters can view profiles, and the 
Training and Placement Officer (TPO) can manage the entire hiring lifecycle seamlessly.

#  Tech Stack
* **Frontend:** React.js, Tailwind CSS
* **Backend:** Node.js, Express.js
* **Database:** MongoDB 
* **Authentication:** JSON Web Tokens (JWT) & bcrypt

##  Key Features

###  For Students
* **Automated Resume Generation:** Build and export standardized resumes directly from the profile.
* **Drive Tracking:** View upcoming company visits, eligibility criteria, and deadlines in one dashboard.
* **Application Status:** Track real-time progress (Applied ➔ Shortlisted ➔ Interview ➔ Placed).

###  For Recruiters
* **Candidate Shortlisting:** Review applications, download student resumes in bulk, and update selection statuses.
* **Job Posting:** Submit role requirements, package details, and technical prerequisites directly to the college.

##  System Architecture & Logic
* **Role-Based Access Control (RBAC):** The system serves completely different UI dashboards and API routes depending on whether the logged-in user is a Student, Admin, or Recruiter.
* **Dynamic Filtering:** Complex database queries allow the admin to instantly pull up students who meet strict company criteria (e.g., "B.Tech CSE with CGPA > 8.5 and 0 active backlogs").

## Run Locally

**1. Clone the repository
\`\`\` bash
git clone https://github.com/yourusername/smart-placement-system.git
\`\`\`
**2. Setup the Backend
\`\`\`bash
cd server
npm install
\`\`\`
* Create a `.env` file in the root of the server directory:
  \`\`\`env
  PORT=5000
  MONGO_URI=your_mongodb_connection_string
  MYSQL_HOST=localhost
  MYSQL_USER=root
  MYSQL_PASSWORD=your_sql_password
  JWT_SECRET=your_jwt_secret_key
  \`\`\`
* Start the server:
\`\`\`bash
npm run dev
\`\`\`

**3. Setup the Frontend
\`\`\`bash
cd client
npm install
npm run dev
\`\`\`

## 🔮 Future Scope
* Implementing an automated email notification system (using Nodemailer) for interview schedule updates.
* Integrating an AI-based resume parsing tool to auto-fill student profiles.
