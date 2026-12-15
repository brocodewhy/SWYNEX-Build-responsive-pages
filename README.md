# Form & Flow — Responsive Service Booking Website

## Project Overview

Form & Flow is a responsive service booking website developed as part of Task 01 of the Swynex Technologies Web Development Internship.

The application displays a catalogue of fictional services using the supplied practice dataset. Users can browse services, search, filter by available time, sort results and interact with a simulated booking flow.

## Features

- Responsive layout for desktop, tablet and mobile.
- Dynamic service listing using JSON data.
- Search services by name.
- Filter services by available time slot.
- Sort available services.
- Booking dialog and confirmation interaction.
- Input validation for service records.
- Empty and invalid-data handling.
- Accessible form labels and keyboard-friendly interactions.
- Reduced-motion support.

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- JSON

No backend, database, payment gateway or authentication system is implemented. Booking is simulated on the frontend.

## Project Structure

```text
form-and-flow/
│
├── index.html
├── styles.css
├── app.js
├── README.md
├── ASSUMPTIONS.md
│
├── data/
│   ├── services.json
│   ├── mock-input.json
│   ├── practice-data-original.csv
│   └── data-dictionary.csv
│
└── evidence/
    ├── validation-results.csv
    ├── validation-notes.md
    └── invalid-duration-fixture.json
```

## Setup Instructions

1. Download or clone the project.
2. Open the project folder in VS Code.
3. Open the integrated terminal.
4. Run the following command:

```bash
python3 -m http.server 8000
```

5. Open the following URL in your browser:

```text
http://localhost:8000
```

Python is used only to serve the static website locally.

## Data Structure

The application uses the following fields:

| Field | Description |
|---|---|
| service_id | Unique service identifier |
| name | Service name |
| duration_min | Service duration in minutes |
| price | Numeric service price; currency not specified in supplied data |
| available_slot | Available time in HH:MM format |

The supplied dataset contains 24 fictional practice records.

## Validation

Three validation scenarios were tested:

1. Normal input — all 24 service records load.
2. Empty input — an empty JSON array produces no service cards.
3. Invalid input — a negative service duration is rejected by validation.

Detailed expected and observed results are documented in `evidence/validation-notes.md` and `evidence/validation-results.csv`.

## Assumptions

- The supplied records represent fictional practice data.
- The original field names and units are preserved.
- Duration must be a positive integer.
- Price must be a non-negative numeric value.
- Available slots use 24-hour HH:MM formatting.
- Booking is a frontend demonstration and does not create a real reservation.

See `ASSUMPTIONS.md` for additional details.

## Limitations

- No real booking or reservation is created.
- No backend or database is connected.
- No payment processing is available.
- Service availability is based only on the supplied static dataset.
- The application has been tested locally; production deployment has not been included in this task.

## Project Outcome

The project demonstrates responsive page development, JSON-based data rendering, user interactions, input validation and documented testing for a simulated service booking application.
