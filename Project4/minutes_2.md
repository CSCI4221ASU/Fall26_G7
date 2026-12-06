# Jordan Rashawn Flowers

## CampusConnect - Sprint 4 Scrum Documentation 2

- Course: CSCI 4221 Software Engineering
- Group: 7
- Product: CampusConnect
- Sprint: 4
- ScrumMaster: Professor Hu
- Proposed Scrum Date: October 26, 2026
- Documentation Date: December 1, 2026
- Session Type: Individual architecture documentation

## Agenda

1. Review proposed container architecture.
2. Define major components and sub-components.
3. Identify necessary application files.
4. Establish database relationships.
5. Document component responsibilities.

## Major Components

### Frontend

- Login and registration interface.
- Student dashboard.
- Assignment management interface.
- Course scheduling interface.
- GPA calculator interface.
- Graduation progress interface.

### Backend

- Authentication service.
- Dashboard service.
- Assignment management service.
- Scheduling service.
- GPA calculation service.
- Graduation progress service.

### Database

A shared PostgreSQL database stores application data
and supports relationships between components.

## Necessary Files

Proposed implementation files include:

- Dockerfile.
- docker-compose.yml.
- package.json.
- Frontend interface files.
- Backend routes and controllers.
- Database configuration files.
- SQL schema files.
- Environment configuration templates.

## Product Backlog

| PBI | Status | Sprint | Estimate | Assigned | Reviewer |
| --- | --- | --- | --- | --- | --- |
| Frontend component | Designed | 4 | 2 hours | Jordan Flowers | Self-review |
| Backend component | Designed | 4 | 3 hours | Jordan Flowers | Self-review |
| Authentication | Designed | 4 | 2 hours | Jordan Flowers | Self-review |
| Assignment management | Designed | 4 | 2 hours | Jordan Flowers | Self-review |
| Course scheduling | Designed | 4 | 2 hours | Jordan Flowers | Self-review |
| GPA calculator | Designed | 4 | 2 hours | Jordan Flowers | Self-review |
| Graduation progress | Designed | 4 | 2 hours | Jordan Flowers | Self-review |

## Database Assignments

| Component | Related Tables |
| --- | --- |
| Authentication | users |
| Dashboard | Multiple tables |
| Assignments | assignments, courses |
| Scheduling | schedules, courses |
| GPA calculator | grades, courses |
| Graduation progress | graduation_requirements |

## Documentation Note

This retrospective design summary was prepared on
December 1, 2026. Historical meeting attendance
and dates have not been independently verified.

