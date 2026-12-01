# CampusConnect - Prototype Design

**Author:** Jordan Rashawn Flowers  
**Course:** CSCI 4221 - Software Engineering  
**Instructor:** Professor Hu  
**Group:** 7  
**Sprint:** 2  
**Role:** Product Owner and Sole Developer  
**Announcement Date:** September 18, 2026  
**Original Due Date:** October 9, 2026  

## 1. Design Overview

CampusConnect is a proposed student academic and campus
management system designed to help college students organize
their academic responsibilities and monitor their progress.

The prototypes use a consistent navy blue, gold, and white
color scheme to establish a professional university-inspired
visual identity.

## 2. Login and Registration

![Login Prototype](prototypes/01_login.png)

### Purpose

Provide students with an entry point to the application.

### Proposed Interactions

- Enter email address and password.
- Sign into an existing account.
- Access account registration.
- Recover forgotten passwords.
- Navigate to the student dashboard.

## 3. Student Dashboard

![Dashboard Prototype](prototypes/02_dashboard.png)

### Purpose

Provide a centralized overview of academic information.

### Proposed Interactions

- View upcoming deadlines.
- Review academic performance.
- Access assignments.
- Open the course schedule.
- Navigate to GPA and graduation tracking.

## 4. Assignment Management

![Assignments Prototype](prototypes/03_assignments.png)

### Purpose

Help students organize coursework and academic deadlines.

### Proposed Interactions

- View assignments and due dates.
- Add new assignments.
- Update assignment status.
- Identify upcoming deadlines.
- Organize assignments by course.

## 5. Course Schedule

![Course Schedule Prototype](prototypes/04_schedule.png)

### Purpose

Allow students to organize their weekly academic schedule.

### Proposed Interactions

- View scheduled classes.
- Identify course times and locations.
- Review weekly academic commitments.
- Manage course information.

## 6. GPA Calculator

![GPA Calculator Prototype](prototypes/05_gpa_calculator.png)

### Purpose

Help students estimate their academic performance.

### Proposed Interactions

- Enter course grades.
- Enter credit hours.
- Calculate estimated GPA.
- Review academic performance.

## 7. Graduation Progress

![Graduation Progress Prototype](prototypes/06_graduation_progress.png)

### Purpose

Help students monitor progress toward degree completion.

### Proposed Interactions

- View completed credit hours.
- Identify remaining credit requirements.
- Review degree completion progress.
- Identify outstanding academic requirements.

## 8. Proposed Navigation Flow

```mermaid
flowchart TD
    A[Login or Registration] --> B[Student Dashboard]
    B --> C[Assignment Management]
    B --> D[Course Schedule]
    B --> E[GPA Calculator]
    B --> F[Graduation Progress]
    C --> B
    D --> B
    E --> B
    F --> B
    B --> G[Logout]
```

## 9. Design Principles

- Consistent visual identity.
- Clear navigation.
- Readable typography.
- Organized academic information.
- Accessible interface design.
- Responsive layout as a future implementation goal.

## 10. Prototyping Method

AI-assisted visual prototyping was used to create six
initial interface mockups, as permitted by the assignment.

The prototypes demonstrate proposed functionality and
navigation before full software implementation.

All displayed academic information is fictional
demonstration data. Sample values may vary between screens.

## 11. Current Limitations

The prototypes are static visual designs. Authentication,
database integration, GPA calculations, and other interactive
features have not been implemented or functionally tested
as part of these mockups.

## 12. Future Development

Future sprints may focus on software architecture,
database design, frontend implementation, backend services,
security, integration, and functional testing.
