Aspireya Career Counselling Onboarding Form
A deployment-ready onboarding form with a polished responsive frontend, validation, an API endpoint, and SQLite storage.

Folder Structure
aspireya-onboarding-form/
├─ public/
│  ├─ index.html
│  ├─ styles.css
│  └─ app.js
├─ server/
│  └─ server.mjs
├─ database/
│  └─ schema.sql
├─ data/
│  └─ aspireya.sqlite      # created automatically at runtime
├─ package.json
└─ README.md
Run Locally
npm start
Then open:

http://localhost:3000
This project uses Node's built-in SQLite module, so it requires Node 24 or newer.

API Endpoint
POST /api/onboarding
Request body:

{
  "fullName": "Aarav Sharma",
  "countryCode": "+91",
  "contactNumber": "9876543210",
  "email": "aarav@example.com",
  "city": "Delhi",
  "educationLevel": "12th Pass",
  "query": "I need help choosing between engineering and design careers.",
  "counsellingFor": "Myself"
}
Success response:

{
  "ok": true,
  "id": 1,
  "message": "Your Aspireya counselling request has been submitted."
}
Validation error response:

{
  "ok": false,
  "errors": {
    "email": "Enter a valid email address."
  }
}
Database Schema
The SQL schema lives in database/schema.sql. Submissions are stored in the onboarding_submissions table with validation-friendly fields:

full_name
country_code
contact_number
email
city
education_level
query
counselling_for
created_at
Deployment Notes
Set PORT in your hosting platform if needed.
Keep the data/ directory writable for SQLite.
For serverless hosting, move the API logic to the platform's route handler and connect it to a managed database such as PostgreSQL, MySQL, Supabase, or Turso.