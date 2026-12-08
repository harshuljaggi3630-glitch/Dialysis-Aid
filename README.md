# DialysisAid

**Chronic Dialysis Patient Financial Subsidies and Treatment Aid
System**

DialysisAid is a CSE326 academic project by **TEAM RAGE**. It is a
frontend website prototype demonstrating how financial-aid information
for chronic dialysis patients, sponsorship packages, treatment
attendance, and donation progress can be organized.

> **Important:** This is an educational frontend prototype. Patient
> records are fictional/sample data. Sponsorship packages and funding
> progress are demonstrations only. The website does not process real
> payments, use a backend database, provide authentication, or perform
> actual hospital verification.

## Project Details

-   **Project name:** DialysisAid
-   **Course:** CSE326
-   **Team:** TEAM RAGE
-   **Team members:** Harshul Jaggi, Kartik Sharma, Keshav Jha
-   **Technologies:** HTML, CSS, JavaScript
-   **Hosting:** GitHub Pages

## Links

-   **Live website:**
    https://harshuljaggi3630-glitch.github.io/Dialysis-Aid/
-   **GitHub repository:**
    https://github.com/harshuljaggi3630-glitch/Dialysis-Aid

## Features

### Home Page

-   Introduces the project and its purpose.
-   Provides navigation to the other pages.

### Patients Page

-   Displays sample patient information, including hospital, monthly
    medical expenditure, family income, and sessions needed.
-   Includes patient search and an Add Patient demonstration.
-   Provides demo sponsorship packages:
    -   **\$15:** represents one dialysis session in the demonstration.
    -   **\$60:** represents a four-session monthly package in the
        demonstration.
-   Shows demo donation progress and funded-session counters.

### Treatment & Donations Page

-   Demonstrates treatment attendance logging.
-   Includes **Scheduled**, **Completed**, **Verified**, and **Missed**
    statuses.
-   Displays sample donation and treatment records.

### Local Data

-   Uses browser **LocalStorage** to retain demo data locally between
    page refreshes, unless browser storage is cleared or unavailable.

## Technologies Used

  Technology     Purpose
  -------------- --------------------------------------------------
  HTML           Webpage structure and content
  CSS            Styling, layout, and responsive presentation
  JavaScript     Interactive features and demo data updates
  LocalStorage   Local browser persistence for demonstration data
  GitHub Pages   Hosting the static website

## Project Structure

``` text
Dialysis-Aid/
├── index.html       # Home page
├── patients.html   # Patient directory and sponsorship demo
├── treatment.html  # Treatment and donations demo
├── style.css       # Shared styling
└── script.js       # Frontend interactions and LocalStorage logic
```

## Run Locally

1.  Download or clone the repository.
2.  Open the project folder.
3.  Open `index.html` in a web browser.

Alternatively, open the folder in Visual Studio Code and use the Live
Server extension if it is installed.

## Deployment

The website is deployed using GitHub Pages from the repository's `main`
branch and root directory.

## Team Presentation

-   **Harshul Jaggi:** Home Page and project overview
-   **Kartik Sharma:** Patients Page, patient directory, Add Patient,
    and sponsorship demonstration
-   **Keshav Jha:** Treatment & Donations Page, attendance statuses, and
    records

## Limitations

-   Frontend-only academic prototype.
-   No backend server or shared database.
-   No real payment gateway or money transfer.
-   No login or authentication system.
-   No actual hospital or treatment verification.
-   Sample patient information is fictional and is not real medical
    data.

## Future Scope

Potential improvements: - Backend and database integration - Secure
login and role-based access - Hospital or authorized staff verification
workflow - Secure payment gateway integration - Stronger privacy and
patient-data protection - Reports and notifications

## Academic Use

Developed for educational demonstration as part of **CSE326**.
