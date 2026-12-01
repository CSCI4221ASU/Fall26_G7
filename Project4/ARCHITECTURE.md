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
