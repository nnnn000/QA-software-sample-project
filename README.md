# 📄 Swag Labs Login testing

[![Cypress Tests](https://img.shields.io/badge/End--to--End%20Testing-Cypress-green)](https://www.cypress.io/)
[![Language](https://img.shields.io/badge/Language-JavaScript-yellow)]()
[![Test Cases](https://img.shields.io/badge/Test%20Cases-Google%20Sheets-blue)](ใส่ลิงก์ Google Sheet Test Case ที่นี่)

---

## 🚀 Overview

This project serves as a comprehensive demonstration of my Software Testing skills, encompassing both **Automated Testing** (E2E) and **Manual Test Case Management**. The primary objective is to test the **[ระบุชื่อแอปพลิเคชันหรือฟีเจอร์ที่โปรเจกต์นี้เน้นทดสอบ เช่น "Login Process and the E-commerce Checkout Workflow on a Demo Application"]**.

### 🎯 Project Highlights

* **Cypress E2E Automation:** Developed robust test suites covering key application workflows.
* **Best Practices:** Implemented **Environment Variables** using the `.env` file and accessed them via `Cypress.env()` for secure configuration management.
* **Organized Test Data:** Utilized Cypress Fixtures (`.json`) for efficient and reusable test data management.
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

| Folder/File | Purpose |
| :--- | :--- |
| `cypress/e2e` | Contains the E2E Test Scripts (`.cy.js`) for running automation. |
| `cypress/fixtures` | JSON files for storing reusable, structured Test Data. |
| `cypress/support` | Files for Custom Commands and global configurations loaded before tests. |
| `cypress.config.js` | The main Cypress configuration file, including logic for loading Environment Variables. |
| **`.env`** | File for defining sensitive environment-specific variables **(Ignored by Git)**. |
| `package.json` | Defines project dependencies and custom npm scripts. |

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
    ```

### 2. Environment Variables Configuration

1.  Create a file named **`.env`** at the root of the project.
2.  Add necessary variables (Example):
    ```env
    # .env
    CYPRESS_BASE_URL=[https://qa.myapp.com](https://qa.myapp.com)
    TEST_USERNAME=my_test_user
    TEST_PASSWORD=my_secure_pass
    ```

### 3. Running Automation Tests

Run all tests in Headless mode (via Terminal):

| Command | Description |
| :--- | :--- |
| `npx cypress run` | Runs all tests with video recording enabled (default behavior). |
| `npx cypress run --config video=false` | **Runs all tests without video recording** (faster execution). |
| `npx cypress open` | Opens the Test Runner GUI for interactive testing and debugging. |

---

## 📝 Manual Test Cases

In addition to automated tests, comprehensive Manual Test Cases have been systematically documented to cover **[ระบุขอบเขตการทดสอบ เช่น "Requirements that are difficult to automate or critical edge cases"]**.

**🌐 Link to Manual Test Cases (Google Sheets):**
[Insert the link to your Google Sheet Test Cases here]
*(Note: Please ensure the link access permission is set to "Anyone with the link" for review.)*

---

## 🙋 Contact

If you have any questions about this project, the test cases, or the code implementation, please feel free to reach out:

* **Name:** [Your Name]
* **Email:** [Your Email Address]
* **LinkedIn:** [Your LinkedIn Profile Link]