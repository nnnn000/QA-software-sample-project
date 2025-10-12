# 📄 Swag Labs Login testing

[![Test Cases](https://img.shields.io/badge/Test%20Cases-Google%20Sheets-blue)](https://docs.google.com/spreadsheets/d/1KajMcFIM-DAswB_lGCLtwTJqNz3KFeLW58RPH5nTNBo/edit?usp=drive_link)

---

## 🚀 Overview

This project serves as a comprehensive demonstration of my Software Testing skills, encompassing both **Automated Testing** (E2E) and **Manual Test Case Management**. The primary objective is to test the **Login Process on a Demo Application"]**.

### 🎯 Project Highlights

* **Cypress E2E Automation:** Developed robust test suites covering key application workflows.
* **Best Practices:** Implemented **Environment Variables** using the `.env` file and accessed them via `Cypress.env()` for secure configuration management.
* **Comprehensive Manual Test Cases:** Documented detailed Manual Test Cases, including steps and expected results, using Google Sheets.

---

## 🛠️ Technology Stack

| Category | Tool | Purpose |
| :--- | :--- | :--- |
| **Automation Framework** | **Cypress** | End-to-End Testing |
| **Language** | **JavaScript** | Primary language for writing Test Script |
| **Dependency Management** | **Node.js / npm** | Runtime Environment and Package Manager |
| **Config/Data** | **`.env`** | Managing sensitive, environment-specific variables (e.g., credentials, API Keys) |
| **Test Case Management** | **Google Sheets** | Storing Manual Test Cases, Test Steps, and Expected Results |

---

## 📂 Project Structure

The project follows a standard Cypress structure with key elements organized as follows:

.
|-- cypress/
|   |-- downloads/          # 🚫 Ignored by Git (Files downloaded during tests)
|   |-- e2e/                # E2E Test Scripts (.cy.js)
|   |-- fixtures/           # JSON files for storing reusable Test Data
|   |-- support/            # Custom Commands and global configurations
|   |-- videos/             # 🚫 Ignored by Git (Test recording files)
|   `-- screenshots/        # 🚫 Ignored by Git (Files captured on failure)
|
|-- node_modules/           # 🚫 Ignored by Git (Project dependencies)
|
|-- .env                    # 🔒 Ignored by Git (Sensitive Environment Variables)
|-- .gitignore              # Defines files and folders to ignore
|-- cypress.config.js       # Main Cypress configuration and env loading logic
|-- package.json            # Defines dependencies and custom npm scripts
`-- package-lock.json       # Locks dependency versions for consistent builds

---

## ⚙️ Setup and Run Instructions

### 1. Installation

1.  Clone this repository:
    ```bash
    git clone [Insert your GitHub repository link]
    cd [your-project-folder-name]
    ```
2.  Install all required dependencies:
    ```bash
    npm install
    npm install cypress --save-dev
    npm install dotenv
    ```

### 2. Environment Variables Configuration

1.  Create a file named **`.env`** at the root of the project.
2.  Add necessary variables (Example):
    ```env
    # .env
    SUCCESS_USERNAME=standard_user
    SUCCESS_PASSWORD=secret_sauce
    FAIL_USERNAME=wrong_user
    FAIL_PASSWORD=wrong_password
    ```

### 3. Running Automation Tests

Run all tests in Headless mode (via Terminal):

| Command | Description |
| :--- | :--- |
| `npm run cypress:run-no-video` | **Runs all tests without video recording** (faster execution). |
| `npm run cypress:open` | Opens the Test Runner GUI for interactive testing and debugging. |

---

## 📝 Manual Test Cases

Manual Test Cases have been documented to cover specific validation and user experience flows. The scope of manual testing was focused primarily on the Login Page.

**🌐 Link to Manual Test Cases (Google Sheets):**
https://docs.google.com/spreadsheets/d/1KajMcFIM-DAswB_lGCLtwTJqNz3KFeLW58RPH5nTNBo/edit?usp=drive_link

---

## 🙋 Contact

If you have any questions about this project, the test cases, or the code implementation, please feel free to reach out:

* **Name:** Narongton H.
* **Email:** Narongton593@gmail.com