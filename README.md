::: {align="center"}
# 🔐 User Registration System

### A simple, structured approach to user account creation and management.

A web-based academic project focused on validating user information,
preventing duplicate accounts, and handling credentials more safely.

`<br/>`{=html}

![Python](https://img.shields.io/badge/Python-3.x-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-Backend-000000?style=for-the-badge&logo=flask&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-Frontend-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white)

`<br/>`{=html}

**Academic Project · Software Engineering · 2026--27**
:::

------------------------------------------------------------------------

## 📌 Overview

The **User Registration System** is designed to provide a consistent way
for users to create and access accounts through a web interface.

Traditional manual registration can lead to incomplete records,
duplicate entries, and inconsistent data. This project proposes a
centralized registration workflow with server-side validation, unique
email checking, password hashing, and session-based account access.

> **Project note:** This repository's accompanying academic report
> describes the proposed system, sample implementation, and
> development/testing approach. Verify each feature against the current
> source code before describing it as implemented. This is an academic
> prototype, not a claim of production deployment.

## ✨ Core capabilities

The first-version scope described in the project report includes:

  -----------------------------------------------------------------------
  Capability                          Description
  ----------------------------------- -----------------------------------
  📝 User registration                Collect name, email, phone number,
                                      and password

  ✅ Input validation                 Check required fields, email
                                      format, and password confirmation

  📧 Duplicate prevention             Prevent multiple accounts from
                                      using the same email

  🔒 Password protection              Store a password hash instead of
                                      the original password

  🔑 Authentication                   Allow registered users to log in
                                      and log out

  👤 Profile access                   Provide session-protected access to
                                      a user's profile

  🛡️ Admin controls                   Restrict account-management
                                      functions to administrators

  💾 Data storage                     Use SQLite for the academic
                                      prototype
  -----------------------------------------------------------------------

*These are documented system capabilities. Their implementation status
should be confirmed in the source code.*

## 🧰 Technology stack

::: {align="center"}
        Layer        Technology
  ------------------ ---------------------------
       Frontend      HTML5 · CSS3 · JavaScript
       Backend       Python · Flask
       Database      SQLite
   Password hashing  Werkzeug
   Version control   Git · GitHub
:::

## 🔄 How it works

``` mermaid
flowchart TD
    A([Visitor opens registration page]) --> B[Enter account details]
    B --> C{Validate input}
    C -- Invalid --> D[Display validation feedback]
    D --> B
    C -- Valid --> E{Email already registered?}
    E -- Yes --> F[Display duplicate email message]
    F --> B
    E -- No --> G[Generate password hash]
    G --> H[(Save account in database)]
    H --> I[Show registration success]
    I --> J[Proceed to login]
    J --> K[Access protected profile]
```

1.  The visitor enters their details in the registration form.
2.  The server validates the submitted information.
3.  The system checks whether the email address already exists.
4.  The password is converted into a one-way hash.
5.  The account information is stored in the database.
6.  The user receives feedback and can proceed to login.

## 🗃️ Database design

The account model described in the report contains the following fields:

  Field             Purpose
  ----------------- -------------------------------------------
  `user_id`         Unique account identifier
  `full_name`       User's display name
  `email`           Normalized, unique email address
  `phone`           Contact number
  `password_hash`   One-way password hash
  `status`          Account state, such as active or disabled
  `created_at`      Account creation timestamp

SQLite is suitable for a small academic prototype. PostgreSQL or MySQL
could be considered for a larger deployment.

## 🚀 Getting started

### Prerequisites

Make sure you have the following installed:

-   Python 3
-   pip
-   Git
-   A modern web browser

### 1. Clone the repository

``` bash
git clone <YOUR_REPOSITORY_URL>
cd <YOUR_REPOSITORY_DIRECTORY>
```

### 2. Create a virtual environment

``` bash
python -m venv .venv
```

Activate it:

**Windows PowerShell**

``` powershell
.venv\Scripts\Activate.ps1
```

**Linux / macOS**

``` bash
source .venv/bin/activate
```

### 3. Install dependencies

If the repository includes `requirements.txt`:

``` bash
pip install -r requirements.txt
```

Otherwise, install the dependencies required by the application. For a
basic Flask setup:

``` bash
pip install Flask
```

### 4. Run the application

The exact entry-point filename depends on the repository. If it is
`app.py`, you can typically run:

``` bash
flask --app app run --debug
```

Open the local address printed in your terminal.

> ⚠️ Debug mode is intended for local development only. Do not enable it
> in production.

## 🧪 Testing

The project report proposes the following testing approach:

  -----------------------------------------------------------------------
  Test type                           What to verify
  ----------------------------------- -----------------------------------
  Unit testing                        Email validation, password rules,
                                      hash verification

  Integration testing                 Registration route and database
                                      interaction

  System testing                      Registration, login, profile
                                      access, and logout

  Regression testing                  Previously working features after
                                      code changes

  Security testing                    Password storage, SQL injection
                                      resistance, session handling, and
                                      authorization

  Acceptance testing                  Whether users can complete the
                                      registration workflow
  -----------------------------------------------------------------------

**Testing status:** Add actual test results and evidence after executing
the tests. Proposed test cases should not be presented as passed tests.

## 🛡️ Security considerations

Because the application handles credentials and personal information,
security matters from the first version.

-   Hash passwords using a password-specific hashing function.
-   Never store plain-text passwords.
-   Use parameterized SQL queries or a trusted ORM.
-   Enforce email uniqueness at the database level.
-   Protect private routes with authentication and authorization checks.
-   Invalidate sessions when users log out.
-   Keep secret keys and credentials out of source control.
-   Avoid logging passwords, raw tokens, or other sensitive information.
-   Use HTTPS, CSRF protection, rate limiting, and secure cookie
    settings before real-world deployment.

## 🗺️ Future improvements

Potential enhancements beyond the initial academic scope:

-   [ ] Email verification
-   [ ] Password reset and account recovery
-   [ ] Multi-factor authentication
-   [ ] Profile editing
-   [ ] Improved mobile experience
-   [ ] Audit logs and security monitoring
-   [ ] Migration to PostgreSQL or MySQL
-   [ ] Automated test coverage

## 📚 Project documentation

The academic report follows five Software Engineering phases:

1.  **Communication** -- Problem identification and stakeholder
    requirements.
2.  **Planning** -- Objectives, scope, resources, schedule, and risk
    management.
3.  **Modeling** -- Requirements specification, use cases, class model,
    architecture, and database design.
4.  **Construction** -- Development modules, implementation, validation,
    and testing.
5.  **Deployment** -- Release preparation, operation, backup, and
    maintenance.

## 👥 Project team

      Student ID
  ------------------
   `2025DAMBT10003`
   `2025DAMBT10005`
   `2025DAMBT10007`
   `2025DAMBT10008`
   `2025DAMBT10023`

**Project Guide:** Dr. T. Kameswararao\
**Department:** Computer Science and Engineering (AI & ML)\
**Institution:** VVITU\
**Academic Year:** 2026--27

------------------------------------------------------------------------

::: {align="center"}
### Built as part of an academic Software Engineering project.

**User Registration System** · 2026--27
:::
