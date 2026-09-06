const {Client} = require('pg');
require("dotenv").config();

const sql = `
CREATE TABLE IF NOT EXISTS users (
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
first_name TEXT,
last_name TEXT,
username TEXT unique,
password TEXT,
role TEXT ,
semester INTEGER,
    division TEXT
);

CREATE TABLE IF NOT EXISTS updates(
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
title TEXT,
text TEXT,
category TEXT,
  semester INTEGER,
deadline DATE,
created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
user_id INTEGER REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS placements(
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
company TEXT,
role_name TEXT,
description TEXT,
  semester INTEGER,
deadline DATE,
eligibility TEXT, 
created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
user_id INTEGER REFERENCES users(id) ON DELETE CASCADE
);

INSERT INTO users
(first_name, last_name, username, password, role, semester, division)
VALUES
('Sangna', 'Patel', 'sangna01', 'pass123', 'student', 5, 'D1'),
('Aarav', 'Shah', 'aarav02', 'pass123', 'student', 5, 'D2'),
('Priya', 'Mehta', 'priya03', 'pass123', 'student', 3, 'D1'),
('Rohan', 'Desai', 'rohan04', 'pass123', 'student', 7, 'D3'),
('Neha', 'Joshi', 'neha05', 'pass123', 'teacher', NULL, NULL),
('Rahul', 'Trivedi', 'rahul06', 'pass123', 'teacher', NULL, NULL),
('Anita', 'Patel', 'admin01', 'admin123', 'admin', NULL, NULL);

INSERT INTO updates
(title, text, category, semester, deadline, user_id)
VALUES
('SE Lecture Shifted', 'Software Engineering lecture will be held in Room C-204 tomorrow.', 'lecture', 5, NULL, 5),

('Independence Day Holiday', 'College will remain closed on 15th August.', 'announcement', NULL, NULL, 7),

('DBMS Assignment 2', 'Submit the ER Diagram assignment before the deadline.', 'assignment', 5, '2026-09-12', 5),

('CN Lab Timing Updated', 'Computer Networks lab will begin at 2:00 PM instead of 1:00 PM.', 'lecture', 3, NULL, 6),

('Internal Viva Schedule', 'The viva schedule has been uploaded. Check your allotted time.', 'announcement', NULL, NULL, 7),

('Web Programming Project', 'Complete the React UI and submit before the deadline.', 'assignment', 7, '2026-09-18', 6),

('AI Guest Lecture', 'Industry expert session on AI will be held in Seminar Hall.', 'announcement', NULL, NULL, 5);

INSERT INTO placements
(company, role_name, description, semester, deadline, eligibility, user_id)
VALUES
('TCS', 'Graduate Trainee', 'Campus recruitment drive for final-year students.', 7, '2026-09-10', 'CGPA 6.5+ | CSE & IT', 6),

('Infosys', 'Systems Engineer', 'Online assessment followed by technical interview.', 7, '2026-09-12', 'CGPA 7.0+ | No active backlogs', 6),

('Accenture', 'Associate Software Engineer', 'Hiring for software development roles.', 7, '2026-09-15', 'CGPA 6.5+ | All CS branches', 5),

('Wipro', 'Project Engineer', 'Freshers hiring for engineering graduates.', 5, '2026-09-18', '60% throughout academics', 5),

('Deloitte', 'Technology Analyst', 'Technology consulting and software roles.', 7, '2026-09-20', 'CGPA 7.0+ | Final-year students', 6),

('Capgemini', 'Software Engineer', 'Multiple interview rounds for eligible candidates.', 5, '2026-09-22', 'CGPA 6.0+ | No current backlogs', 5),

('Cognizant', 'Programmer Analyst', 'Entry-level software engineering opportunity.', 7, '2026-09-25', 'CGPA 6.5+ | CSE, IT, AIML', 6);

`;


async function main(){
    console.log("Seeding");
    const client = new Client ({
        connectionString:process.env.DATABASE_URL,
    })
    await client.connect();
    await client.query(sql);
    await client.end();
}

main().catch(console.error);