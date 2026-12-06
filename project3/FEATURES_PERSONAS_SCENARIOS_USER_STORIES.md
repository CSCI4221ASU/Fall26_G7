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
