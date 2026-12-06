# CampusConnect - Project 5 AI Development Prompt

**Student:** Jordan Rashawn Flowers
**Course:** CSCI 4221 Software Engineering
**Instructor:** Professor Hu
**Group:** 7
**Sprint:** 5
**Announcement Date:** November 9, 2026
**Due Date:** December 5, 2026
**Document Preparation Date:** December 1, 2026
**AI Tool:** OpenAI ChatGPT

## Section 1. Brief Statement of the Application

CampusConnect is a cross-platform mobile academic
management application designed for university students.

The application provides a centralized platform for
managing assignments, course schedules, academic grades,
GPA calculations and graduation progress.

Develop the application using React Native, Expo and
TypeScript for iOS, Android and local web testing.

Use the Albany State University inspired navy-and-gold
visual design established in Project 2.

## Section 2. Product Vision Statement

The following product vision is extracted from Project 1.


For college students who need an organized and efficient way to manage their academic responsibilities, CampusConnect is a web-based academic management system that provides centralized access to assignments, course schedules, grades, GPA calculations, graduation progress, and academic reminders.

Unlike traditional planners and disconnected academic tools, CampusConnect combines multiple academic management features into one accessible platform, helping students improve productivity, organization, and academic success.


## Section 3. Original Project 2 Prototypes

Implement mobile interfaces based on these six original
visual prototypes.

### Prototype 1 - Login

![Login](prototypes/01_login.png)

### Prototype 2 - Student Dashboard

![Dashboard](prototypes/02_dashboard.png)

### Prototype 3 - Assignment Management

![Assignments](prototypes/03_assignments.png)

### Prototype 4 - Course Schedule

![Schedule](prototypes/04_schedule.png)

### Prototype 5 - GPA Calculator

![GPA Calculator](prototypes/05_gpa_calculator.png)

### Prototype 6 - Graduation Progress

![Graduation Progress](prototypes/06_graduation_progress.png)

Preserve the visual identity, navigation concepts,
academic information and major interface elements.
Adapt desktop prototypes to responsive mobile layouts.

## Section 4. Features, Personas, Scenarios and User Stories

The following requirements are taken from Project 3.

# CampusConnect

## Project 3: Features, Personas, Scenarios and User Stories

**Student:** Jordan Rashawn Flowers
**University:** Albany State University
**Course:** CSCI 4221 - Software Engineering
**Instructor:** Professor Hu
**Semester:** Fall 2026
**Group:** 7
**Sprint:** 3
**Role:** Product Owner and Sole Developer
**Announcement Date:** October 9, 2026
**Original Due Date:** October 16, 2026

## Introduction

CampusConnect is a proposed student academic and campus
management system designed to help college students organize
their academic responsibilities through a centralized platform.

Project 3 builds upon the product vision established in
Project 1 and the six visual prototypes developed in Project 2.

This sprint defines application features, fictional user
personas, usage scenarios, user stories and acceptance criteria.

The features described below are proposed software requirements,
not claims of completed functional implementation.

# Section 1: Features

## F01 - Login and Registration

Purpose:
Provide students with secure access to CampusConnect.

Proposed functionality:
- Register a student account.
- Log in using an email address and password.
- Validate login credentials.
- Provide password recovery.
- Log out securely.

Priority: High

Prototype:

![Login](../prototypes/01_login.png)

## F02 - Student Dashboard

Purpose:
Provide a centralized overview of academic information.

Proposed functionality:
- Display upcoming assignments.
- Display current GPA.
- Display enrolled courses.
- Display graduation progress.
- Provide navigation to academic management features.

Priority: High

Prototype:

![Dashboard](../prototypes/02_dashboard.png)

## F03 - Assignment Management

Purpose:
Help students organize coursework and meet deadlines.

Proposed functionality:
- Create assignments.
- Edit and delete assignments.
- Associate assignments with courses.
- Set deadlines and priorities.
- Track completion status.
- Identify overdue assignments.

Priority: High

Prototype:

![Assignments](../prototypes/03_assignments.png)

## F04 - Course Schedule Management

Purpose:
Allow students to organize and review class schedules.

Proposed functionality:
- Add and remove courses.
- Record course names and meeting times.
- Display weekly class schedules.
- Identify scheduling conflicts.
- Display upcoming academic events.

Priority: High

Prototype:

![Schedule](../prototypes/04_schedule.png)

## F05 - GPA Calculator

Purpose:
Help students understand and plan academic performance.

Proposed functionality:
- Enter course credit hours.
- Enter earned or projected grades.
- Calculate semester GPA.
- Calculate projected cumulative GPA when prior data is available.
- Display academic performance summaries.

Priority: Medium

Prototype:

![GPA Calculator](../prototypes/05_gpa_calculator.png)

## F06 - Graduation Progress Tracker

Purpose:
Help students monitor progress toward degree completion.

Proposed functionality:
- Display required degree credits.
- Track completed credits.
- Identify remaining requirements.
- Display estimated graduation progress.
- Display a proposed graduation timeline.

Priority: High

Prototype:

![Graduation Progress](../prototypes/06_graduation_progress.png)

# Section 2: Personas

The following personas are fictional representative users.

## P01 - First-Year Student

Name: Alex Carter
Age: 18
Academic Level: Freshman

Background:
Alex is adjusting to college and learning how to manage
multiple courses and academic responsibilities.

Goals:
- Understand the weekly class schedule.
- Submit assignments on time.
- Develop effective academic habits.

Challenges:
- Unfamiliarity with college scheduling.
- Difficulty organizing multiple deadlines.

Relevant Features:
- Login and Registration
- Student Dashboard
- Course Schedule Management

## P02 - Busy College Student

Name: Taylor Morgan
Age: 21
Academic Level: Junior

Background:
Taylor balances college coursework, employment and
extracurricular responsibilities.

Goals:
- Organize assignments efficiently.
- Prioritize upcoming deadlines.
- Balance academic and personal responsibilities.

Challenges:
- Limited available time.
- Overlapping assignment deadlines.

Relevant Features:
- Student Dashboard
- Assignment Management
- Course Schedule Management

## P03 - Graduating Senior

Name: Cameron Reed
Age: 22
Academic Level: Senior

Background:
Cameron is preparing for graduation and wants to ensure
that all academic requirements are satisfied.

Goals:
- Monitor completed degree credits.
- Identify remaining graduation requirements.
- Plan the final academic semester.

Challenges:
- Understanding degree requirements.
- Avoiding unexpected graduation delays.

Relevant Features:
- Student Dashboard
- Graduation Progress Tracker
- GPA Calculator

## P04 - Academic Improvement Student

Name: Morgan Ellis
Age: 20
Academic Level: Sophomore

Background:
Morgan wants to improve academic performance and
understand how future grades may affect overall GPA.

Goals:
- Calculate projected semester GPA.
- Monitor academic improvement.
- Establish realistic grade targets.

Challenges:
- Understanding weighted GPA calculations.
- Estimating the impact of future grades.

Relevant Features:
- GPA Calculator
- Student Dashboard
- Assignment Management

# Section 3: Scenarios

## SC01 - Organizing a College Schedule

Persona: P01 - First-Year Student

Alex logs into CampusConnect and accesses the student
dashboard. Alex selects the course schedule feature,
enters course information and reviews the weekly schedule.

The system displays scheduled classes and identifies
potential time conflicts.

Expected Outcome:
Alex can understand the weekly schedule and prepare
for upcoming classes.

Related Features: F01, F02, F04

## SC02 - Managing Assignment Deadlines

Persona: P02 - Busy College Student

Taylor accesses CampusConnect to review upcoming
coursework. Taylor creates an assignment, enters its
deadline, selects a priority and associates it with a course.

The assignment appears in the assignment management
screen and upcoming dashboard reminders.

Expected Outcome:
Taylor can prioritize coursework and track deadlines
from one centralized location.

Related Features: F02, F03

## SC03 - Preparing for Graduation

Persona: P03 - Graduating Senior

Cameron opens the graduation progress tracker and
reviews completed credits and remaining requirements.

The system displays degree completion progress based
on the academic information entered by the student.

Cameron uses the information to prepare questions
for an academic advising appointment.

Expected Outcome:
Cameron can identify remaining requirements and
prepare an informed graduation plan.

The application does not replace official university
degree audits or academic advising.

Related Features: F02, F06

## SC04 - Planning Academic Improvement

Persona: P04 - Academic Improvement Student

Morgan opens the GPA calculator and enters course
credit hours and projected grades.

The system calculates a projected semester GPA.
Morgan changes the projected grades to compare
different academic outcomes.

Expected Outcome:
Morgan understands how different grades may affect
academic performance and can establish grade targets.

Related Features: F02, F05

# Section 4: User Stories

## US01 - Account Registration and Login

As a first-year student,
I want to register and securely log into CampusConnect,
so that I can access my academic information.

Related Feature: F01
Related Persona: P01
Related Scenario: SC01

Acceptance Criteria:
- A user can enter an email address and password.
- Required fields are validated.
- Valid credentials provide dashboard access.
- Invalid credentials display an appropriate error.
- Users can securely log out.

Priority: High

## US02 - View Student Dashboard

As a college student,
I want to view my academic information in one dashboard,
so that I can quickly understand my responsibilities.

Related Feature: F02
Related Persona: P02
Related Scenario: SC02

Acceptance Criteria:
- The dashboard displays upcoming assignments.
- The dashboard displays academic summary information.
- Navigation links provide access to major features.
- Missing information displays an appropriate empty state.

Priority: High

## US03 - Manage Assignments

As a busy college student,
I want to create and track assignments,
so that I can complete coursework before deadlines.

Related Feature: F03
Related Persona: P02
Related Scenario: SC02

Acceptance Criteria:
- Students can create an assignment.
- Assignments include a title, course and deadline.
- Students can edit and delete assignments.
- Students can mark assignments as completed.
- Overdue assignments are clearly identified.

Priority: High

## US04 - View Course Schedule

As a first-year student,
I want to organize my weekly course schedule,
so that I can attend classes and avoid scheduling conflicts.

Related Feature: F04
Related Persona: P01
Related Scenario: SC01

Acceptance Criteria:
- Students can enter course names and meeting times.
- Courses appear in a weekly schedule.
- Students can update or remove courses.
- Overlapping meeting times generate a warning.

Priority: High

## US05 - Calculate Projected GPA

As a student improving my academic performance,
I want to calculate my projected GPA,
so that I can understand how future grades affect my goals.

Related Feature: F05
Related Persona: P04
Related Scenario: SC04

Acceptance Criteria:
- Students can enter grades and credit hours.
- Invalid grades and credit values are rejected.
- GPA is calculated using credit-weighted grade points.
- Results update after valid changes.
- Projected results are identified as estimates.

Priority: Medium

## US06 - Track Graduation Progress

As a graduating senior,
I want to monitor my remaining degree requirements,
so that I can prepare for graduation.

Related Feature: F06
Related Persona: P03
Related Scenario: SC03

Acceptance Criteria:
- Required and completed credits are displayed.
- Remaining credits are calculated.
- Degree completion progress is displayed.
- Incomplete requirements are identified.
- Results are identified as unofficial planning information.

Priority: High

## Requirements Traceability

| Feature | Persona | Scenario | User Story |
| --- | --- | --- | --- |
| F01 | P01 | SC01 | US01 |
| F02 | P02 | SC02 | US02 |
| F03 | P02 | SC02 | US03 |
| F04 | P01 | SC01 | US04 |
| F05 | P04 | SC04 | US05 |
| F06 | P03 | SC03 | US06 |

## Individual Responsibilities

Jordan Rashawn Flowers is responsible for all six feature
definitions, four personas, four scenarios, six user stories,
acceptance criteria and Sprint 3 documentation.

Professor Hu serves as the course ScrumMaster.

## Sprint 3 Deliverable Summary

- Six application feature definitions.
- Four fictional user personas.
- Four usage scenarios.
- Six user stories.
- Acceptance criteria for each user story.
- Requirements traceability table.
- References to six Project 2 visual prototypes.

## Conclusion

Project 3 establishes the functional requirements and
user-centered design foundation for CampusConnect.

The documented features, personas, scenarios and user
stories provide guidance for future architecture design,
software implementation and functional testing.

All personas and example academic information are fictional.
Functional implementation and acceptance testing remain
future development activities.

## Section 5. Architecture Design

The following architecture documentation is taken
from Project 4.

# CampusConnect - Project 4: Architecture

**Student:** Jordan Rashawn Flowers
**Course:** CSCI 4221 - Software Engineering
**Instructor:** Professor Hu
**Group:** 7
**Product:** CampusConnect
**Sprint:** 4
**Role:** Product Owner and Individual Developer
**Announcement Date:** October 23, 2026, 11:08 AM
**Original Due Date:** October 30, 2026

## Introduction

CampusConnect is a proposed cloud-based academic
management application designed to help university
students manage assignments, courses, schedules,
GPA calculations and graduation requirements.

Project 4 establishes the software architecture
necessary to support the product vision, prototypes,
features, personas, scenarios and user stories
developed in Projects 1, 2 and 3.

## Section 1 - Description of the Container

### 1.1 Software Architecture

Software architecture describes the overall structure
of a software system, including its components,
responsibilities, relationships, communication
methods and deployment environment.

Architecture provides a foundation for maintainability,
security, scalability and future development.

### 1.2 Major Architecture Templates

Three common software architecture templates are:

1. Monolithic Architecture

   The application is developed and deployed as
   one unified software system.

2. Layered or Three-Tier Architecture

   The application is separated into presentation,
   application and data layers.

3. Microservices Architecture

   The application is divided into independently
   deployable services that communicate through
   defined interfaces and APIs.

CampusConnect uses a proposed three-tier architecture
with a modular backend and containerized deployment.

### 1.3 Cloud-Based Software

Cloud-based software operates on computing
infrastructure accessible through a network.

Users access CampusConnect through a web browser
without installing the entire application locally.

Potential benefits include:

- Remote accessibility.
- Centralized application management.
- Shared database access.
- Scalable computing resources.
- Simplified deployment and maintenance.
- Centralized backup and recovery.

### 1.4 Docker

Docker is a platform used to package, distribute
and run applications inside containers.

Docker helps provide consistent application
environments across development, testing
and production systems.

### 1.5 Container

A container is an isolated running environment
created from a container image.

Containers package application code, runtime
dependencies, libraries and configuration.

Containers share the host operating system kernel
while maintaining isolated application environments.

### 1.6 Docker Image

A Docker image is a packaged template containing
the files, dependencies and instructions required
to create a container.

Images can be versioned and distributed through
container registries.

### 1.7 Docker Daemon

The Docker daemon is a background service that
manages Docker images, containers, networks
and storage volumes.

The Docker client communicates with the daemon
to perform container management operations.

### 1.8 Proposed CampusConnect Containers

CampusConnect will use three primary containers.

#### Frontend Container

Responsibilities:

- Serve the student web interface.
- Display login and registration screens.
- Display dashboard information.
- Provide assignment management interfaces.
- Display course schedules.
- Display GPA calculations.
- Display graduation progress.

Proposed technologies:

- Nginx.
- HTML.
- CSS.
- JavaScript.

Container contents:

- Frontend source files.
- Static assets.
- Application stylesheets.
- JavaScript files.
- Nginx configuration.

#### Backend Container

Responsibilities:

- Process application requests.
- Authenticate users.
- Enforce authorization.
- Validate submitted information.
- Execute academic management logic.
- Communicate with the database.
- Return structured API responses.

Proposed technologies:

- Node.js.
- Express.js.
- PostgreSQL database client.
- Password hashing library.

Container contents:

- Application source code.
- Node.js runtime.
- Application dependencies.
- API routes.
- Controllers.
- Services.
- Authentication middleware.
- Database connection configuration.

#### Database Container

Responsibilities:

- Store registered user information.
- Store assignments.
- Store academic courses.
- Store course schedules.
- Store grades.
- Store graduation requirements.

Proposed technology:

- PostgreSQL.

Database information will be stored in a persistent
Docker volume so that records are preserved when
the database container is replaced.

### 1.9 Container Communication

The frontend communicates with the backend through
RESTful API requests.

Nginx forwards API requests to the backend through
a private container network.

The backend communicates with PostgreSQL using
a database connection and parameterized SQL queries.

The database will not be directly exposed to
public internet traffic.

### 1.10 Architecture Diagram

See the proposed architecture diagram:

[CampusConnect Architecture](diagrams/architecture.drawio)

```mermaid
flowchart TD
    A[Student Web Browser] -->|HTTPS| B[Frontend Container]
    B -->|REST API| C[Backend Container]
    C -->|SQL| D[PostgreSQL Container]
    D --> E[Persistent Database Volume]
```

## Section 2 - Components and Necessary Files

### 2.1 Authentication Component

Purpose:

Manage registration, login, logout and
authorized access to student information.

Subcomponents:

- Registration service.
- Login service.
- Password hashing.
- Authentication middleware.
- Session or token management.

Proposed files:

- frontend/login.html
- frontend/register.html
- backend/routes/authRoutes.js
- backend/controllers/authController.js
- backend/services/authService.js
- backend/middleware/authMiddleware.js

Related database table: users.

### 2.2 Student Dashboard Component

Purpose:

Provide a centralized overview of academic
information and upcoming responsibilities.

Subcomponents:

- Academic summary.
- Upcoming assignments.
- Schedule overview.
- GPA summary.
- Graduation progress summary.

Proposed files:

- frontend/dashboard.html
- frontend/js/dashboard.js
- backend/routes/dashboardRoutes.js
- backend/controllers/dashboardController.js
- backend/services/dashboardService.js

Related tables:

- users
- assignments
- courses
- grades
- graduation_requirements

### 2.3 Assignment Management Component

Purpose:

Allow students to create, view, update and
remove academic assignments.

Subcomponents:

- Assignment creation.
- Assignment editing.
- Deadline tracking.
- Priority management.
- Completion status.

Proposed files:

- frontend/assignments.html
- frontend/js/assignments.js
- backend/routes/assignmentRoutes.js
- backend/controllers/assignmentController.js
- backend/services/assignmentService.js

Related database table: assignments.

### 2.4 Course Scheduling Component

Purpose:

Allow students to manage academic courses
and weekly class schedules.

Subcomponents:

- Course registration records.
- Schedule creation.
- Class meeting information.
- Weekly schedule display.

Proposed files:

- frontend/schedule.html
- frontend/js/schedule.js
- backend/routes/courseRoutes.js
- backend/controllers/courseController.js
- backend/services/scheduleService.js

Related database tables:

- courses
- schedules

### 2.5 GPA Calculator Component

Purpose:

Calculate academic GPA using course credit
hours and recorded grade points.

Subcomponents:

- Grade entry.
- Credit hour management.
- Semester GPA calculation.
- Cumulative GPA calculation.

Proposed files:

- frontend/gpa.html
- frontend/js/gpa.js
- backend/routes/gpaRoutes.js
- backend/controllers/gpaController.js
- backend/services/gpaService.js

Related database tables:

- courses
- grades

GPA calculation:

GPA = Total Quality Points / Total GPA Credit Hours

Quality Points = Grade Points x Credit Hours

Institution-specific rules for repeated courses,
withdrawals and excluded grades must be applied
during future implementation.

### 2.6 Graduation Progress Component

Purpose:

Allow students to monitor degree requirements
and progress toward graduation.

Subcomponents:

- Degree requirement tracking.
- Completed credit calculation.
- Remaining credit calculation.
- Graduation progress visualization.

Proposed files:

- frontend/graduation.html
- frontend/js/graduation.js
- backend/routes/graduationRoutes.js
- backend/controllers/graduationController.js
- backend/services/graduationService.js

Related database tables:

- users
- courses
- grades
- graduation_requirements

### 2.7 Infrastructure Components

Proposed infrastructure files:

- frontend/Dockerfile
- frontend/nginx.conf
- backend/Dockerfile
- backend/package.json
- backend/package-lock.json
- backend/server.js
- backend/config/database.js
- docker-compose.yml
- .env.example
- .gitignore
- database/schema.sql

These files represent the proposed future
implementation structure.

They are not claimed to be implemented or
deployed as part of this architecture document.

### 2.8 Proposed REST API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | /api/auth/register | Register account |
| POST | /api/auth/login | Authenticate user |
| POST | /api/auth/logout | End session |
| GET | /api/dashboard | Retrieve academic summary |
| GET | /api/assignments | Retrieve assignments |
| POST | /api/assignments | Create assignment |
| PUT | /api/assignments/:id | Update assignment |
| DELETE | /api/assignments/:id | Remove assignment |
| GET | /api/courses | Retrieve courses |
| POST | /api/courses | Create course |
| GET | /api/schedules | Retrieve class schedules |
| POST | /api/schedules | Create schedule |
| GET | /api/gpa | Calculate GPA |
| POST | /api/grades | Record grade |
| GET | /api/graduation | Retrieve degree progress |

### 2.9 Security Architecture

Proposed security controls include:

- HTTPS encryption.
- Secure password hashing.
- Authentication and authorization.
- Input validation.
- Parameterized SQL queries.
- Restricted database network access.
- Environment-based secret management.
- User-specific data access controls.
- Database backups.
- Secure session management.

Each authenticated student will only be authorized
to access their own academic information.

## Section 3 - Structure of Related Database Tables

### 3.1 Database Architecture

CampusConnect will use a shared PostgreSQL
relational database.

The database will be accessed through the backend
application rather than directly by the frontend.

A shared database provides centralized academic
information and supports relationships between
application components.

### 3.2 Users Table

| Column | Data Type | Constraint |
| --- | --- | --- |
| user_id | BIGINT | Primary key |
| first_name | VARCHAR(100) | Not null |
| last_name | VARCHAR(100) | Not null |
| email | VARCHAR(255) | Unique, not null |
| password_hash | TEXT | Not null |
| created_at | TIMESTAMPTZ | Default current time |

Purpose:

Store registered student accounts and
authentication information.

### 3.3 Courses Table

| Column | Data Type | Constraint |
| --- | --- | --- |
| course_id | BIGINT | Primary key |
| user_id | BIGINT | Foreign key |
| course_code | VARCHAR(30) | Not null |
| course_name | VARCHAR(150) | Not null |
| credit_hours | NUMERIC(4,1) | Positive |
| semester | VARCHAR(30) | Not null |
| academic_year | INTEGER | Not null |

Purpose:

Store academic courses associated with
individual student accounts.

### 3.4 Assignments Table

| Column | Data Type | Constraint |
| --- | --- | --- |
| assignment_id | BIGINT | Primary key |
| course_id | BIGINT | Foreign key |
| title | VARCHAR(200) | Not null |
| description | TEXT | Optional |
| due_date | TIMESTAMPTZ | Not null |
| priority | VARCHAR(20) | Valid priority |
| status | VARCHAR(20) | Valid status |
| created_at | TIMESTAMPTZ | Default current time |

Purpose:

Store assignments, deadlines, priorities
and completion status.

### 3.5 Schedules Table

| Column | Data Type | Constraint |
| --- | --- | --- |
| schedule_id | BIGINT | Primary key |
| course_id | BIGINT | Foreign key |
| day_of_week | SMALLINT | 1 through 7 |
| start_time | TIME | Not null |
| end_time | TIME | After start time |
| location | VARCHAR(150) | Optional |

Purpose:

Store course meeting days, times and locations.

### 3.6 Grades Table

| Column | Data Type | Constraint |
| --- | --- | --- |
| grade_id | BIGINT | Primary key |
| course_id | BIGINT | Foreign key, unique |
| letter_grade | VARCHAR(5) | Not null |
| grade_points | NUMERIC(3,2) | 0 through 4 |
| recorded_at | TIMESTAMPTZ | Default current time |

Purpose:

Store final course grades used for
academic GPA calculations.

### 3.7 Graduation Requirements Table

| Column | Data Type | Constraint |
| --- | --- | --- |
| requirement_id | BIGINT | Primary key |
| user_id | BIGINT | Foreign key |
| requirement_name | VARCHAR(150) | Not null |
| required_credits | NUMERIC(5,1) | Nonnegative |
| completed_credits | NUMERIC(5,1) | Nonnegative |

Purpose:

Store student-specific degree requirement
categories and recorded completion progress.

### 3.8 Database Relationships

- One user can have many courses.
- One user can have many graduation requirements.
- One course can have many assignments.
- One course can have many schedule entries.
- One course can have zero or one final grade.

The database uses primary keys and foreign keys
to maintain referential integrity.

### 3.9 Entity Relationship Diagram

[CampusConnect Database ERD](diagrams/database_erd.drawio)

```mermaid
erDiagram
    USERS ||--o{ COURSES : owns
    USERS ||--o{ GRADUATION_REQUIREMENTS : tracks
    COURSES ||--o{ ASSIGNMENTS : contains
    COURSES ||--o{ SCHEDULES : follows
    COURSES ||--o| GRADES : receives
```

### 3.10 SQL Schema

The proposed PostgreSQL schema is provided in:

[Database Schema](DATABASE_SCHEMA.sql)

### 3.11 Individual Responsibilities

Jordan Rashawn Flowers is responsible for:

- Cloud architecture design.
- Container descriptions.
- Component and subcomponent design.
- Proposed application file structure.
- Database table design.
- Database relationships.
- Architecture diagrams.
- Product backlog.
- Sprint documentation.
- Repository management.

Professor Hu serves as the course ScrumMaster.

### 3.12 Requirements Traceability

| Feature | Component | Related Tables |
| --- | --- | --- |
| F01 Authentication | Authentication | users |
| F02 Dashboard | Student Dashboard | Multiple tables |
| F03 Assignments | Assignment Management | assignments |
| F04 Scheduling | Course Scheduling | courses, schedules |
| F05 GPA | GPA Calculator | courses, grades |
| F06 Graduation | Graduation Progress | graduation_requirements |

## Conclusion

CampusConnect uses a proposed cloud-based,
three-tier architecture consisting of frontend,
backend and database containers.

The architecture supports the features and
requirements established in previous projects
while providing a foundation for future
software implementation.

The architecture, API endpoints, database
schema and infrastructure files describe a
proposed system design.

Cloud deployment, functional implementation,
security verification and database integration
testing remain future development activities.

### Database Schema Reference

The following PostgreSQL schema represents the
proposed production database architecture.

```sql
-- CampusConnect Database Schema
-- Jordan Rashawn Flowers
-- CSCI 4221 Software Engineering
-- Professor Hu
-- Group 7 - Project 4 - Sprint 4
-- Proposed PostgreSQL database architecture

BEGIN;

-- 1. Student Accounts

CREATE TABLE IF NOT EXISTS users (
    user_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 2. Academic Courses

CREATE TABLE IF NOT EXISTS courses (
    course_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL,
    course_code VARCHAR(30) NOT NULL,
    course_name VARCHAR(150) NOT NULL,
    credit_hours NUMERIC(4,1) NOT NULL CHECK (credit_hours > 0),
    semester VARCHAR(30) NOT NULL,
    academic_year INTEGER NOT NULL,
    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

-- 3. Assignment Management

CREATE TABLE IF NOT EXISTS assignments (
    assignment_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    course_id BIGINT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    due_date TIMESTAMPTZ NOT NULL,
    priority VARCHAR(20) NOT NULL DEFAULT 'Medium',
    status VARCHAR(20) NOT NULL DEFAULT 'Pending',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CHECK (priority IN ('Low', 'Medium', 'High')),
    CHECK (status IN ('Pending', 'In Progress', 'Completed')),
    FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
        ON DELETE CASCADE
);

-- 4. Course Scheduling

CREATE TABLE IF NOT EXISTS schedules (
    schedule_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    course_id BIGINT NOT NULL,
    day_of_week SMALLINT NOT NULL CHECK (day_of_week BETWEEN 1 AND 7),
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    location VARCHAR(150),
    CHECK (end_time > start_time),
    FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
        ON DELETE CASCADE
);

-- 5. Academic Grades

CREATE TABLE IF NOT EXISTS grades (
    grade_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    course_id BIGINT UNIQUE NOT NULL,
    letter_grade VARCHAR(5) NOT NULL,
    grade_points NUMERIC(3,2) NOT NULL,
    recorded_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CHECK (grade_points BETWEEN 0 AND 4),
    FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
        ON DELETE CASCADE
);

-- 6. Graduation Requirements

CREATE TABLE IF NOT EXISTS graduation_requirements (
    requirement_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL,
    requirement_name VARCHAR(150) NOT NULL,
    required_credits NUMERIC(5,1) NOT NULL,
    completed_credits NUMERIC(5,1) NOT NULL DEFAULT 0,
    CHECK (required_credits >= 0),
    CHECK (completed_credits >= 0),
    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

-- Database Indexes

CREATE INDEX IF NOT EXISTS idx_courses_user
    ON courses(user_id);

CREATE INDEX IF NOT EXISTS idx_assignments_course
    ON assignments(course_id);

CREATE INDEX IF NOT EXISTS idx_assignments_due_date
    ON assignments(due_date);

CREATE INDEX IF NOT EXISTS idx_schedules_course
    ON schedules(course_id);

CREATE INDEX IF NOT EXISTS idx_graduation_user
    ON graduation_requirements(user_id);

-- GPA Summary View
-- Uses a standard credit-weighted 4.0 scale.
-- Institution-specific exclusions require future implementation.

CREATE OR REPLACE VIEW student_gpa_summary AS
SELECT
    c.user_id,
    SUM(c.credit_hours) AS total_gpa_credits,
    SUM(c.credit_hours * g.grade_points) AS total_quality_points,
    ROUND(
        SUM(c.credit_hours * g.grade_points)
        / NULLIF(SUM(c.credit_hours), 0),
        2
    ) AS cumulative_gpa
FROM courses c
JOIN grades g ON c.course_id = g.course_id
GROUP BY c.user_id;

-- Graduation Progress View

CREATE OR REPLACE VIEW student_graduation_progress AS
SELECT
    user_id,
    SUM(required_credits) AS total_required_credits,
    SUM(completed_credits) AS total_completed_credits,
    SUM(GREATEST(required_credits - completed_credits, 0))
        AS remaining_credits,
    ROUND(
        SUM(LEAST(completed_credits, required_credits)) * 100.0
        / NULLIF(SUM(required_credits), 0),
        2
    ) AS completion_percentage
FROM graduation_requirements
GROUP BY user_id;

COMMIT;

-- End of proposed CampusConnect database schema.
-- PostgreSQL execution and integration testing remain pending.

```

### AI Implementation Instructions

Generate a working React Native Expo application
using the existing CampusConnect Expo project.

Requirements:

1. Use TypeScript and React Native components.
2. Support iOS, Android and web.
3. Implement all six original prototype screens.
4. Use navy blue, gold and white as primary colors.
5. Provide responsive mobile layouts.
6. Implement working screen navigation.
7. Implement demo login and input validation.
8. Allow users to add and complete assignments.
9. Display a weekly course schedule.
10. Implement credit-weighted GPA calculations.
11. Calculate graduation completion percentages.
12. Display completed and remaining credit hours.
13. Include a working logout action.
14. Provide at least two functional dashboard buttons.
15. Include accessible labels and readable typography.
16. Use fictional demonstration academic records.
17. Avoid collecting real university credentials.
18. Do not include passwords or secrets in source code.
19. Provide instructions for running the application.
20. Perform TypeScript and Expo diagnostic checks.

### Implementation Scope

Sprint 5 will deliver a locally runnable mobile
application with functional demonstration features.

The Project 4 cloud architecture and PostgreSQL
database remain the proposed production architecture.

Local demonstration data may be used for this sprint.
Do not claim production authentication, live database
integration or cloud deployment unless implemented
and verified.

### Acceptance Criteria

- The Expo application starts successfully.
- The dashboard displays the CampusConnect design.
- All six screens are accessible.
- At least two dashboard navigation buttons work.
- GPA calculations return correct results.
- Assignment interactions work.
- Graduation progress calculations work.
- The source code is committed to GitHub.
- Test results accurately reflect observed behavior.

