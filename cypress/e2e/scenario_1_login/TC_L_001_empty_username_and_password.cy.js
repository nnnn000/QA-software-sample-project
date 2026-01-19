// ============================================================
// Environment parameter
// ============================================================

const success_username = Cypress.env('success_username');
const success_password = Cypress.env('success_password');
const fail_username = Cypress.env('fail_username');
const fail_password = Cypress.env('fail_password');

// ============================================================
// 🔹 Test Parameters: TC_L_001 - Login with empty username and password
// ============================================================

// Element Locators
// These selectors are used to locate elements on the Swag Labs login page.
const element_button_login_TC_L_001 = 'input.submit-button.btn_action'
const element_message_above_login_button_TC_L_001 = 'h3[data-test="error"]'

// Test Data / Expected Values
// These are reference values used for assertions within the test case.
const expected_error_message_empty_username_and_empty_password_TC_L_001 = 'Epic sadface: Username is required'

// Target URL
// URL of the application under test
const url_swag_labs_TC_L_001 = 'https://www.saucedemo.com/'

// ============================================================
// 🔹 Test Parameters: TC_L_002 - Login with empty username and valid password
// ============================================================

// Element Locators
// These selectors are used to locate elements on the Swag Labs login page.
const element_button_login_TC_L_002 = element_button_login_TC_L_001
const element_input_password_TC_L_002 = `input[class="input_error form_input"][placeholder="Password"]`
const element_message_above_login_button_TC_L_002 = element_message_above_login_button_TC_L_001

// Test Data / Expected Values
// These are reference values used for assertions within the test case.
const expected_error_message_empty_username_and_valid_password_TC_L_002 = expected_error_message_empty_username_and_empty_password_TC_L_001
const expected_input_valid_password_TC_L_002 = success_password

// Target URL
// URL of the application under test
const url_swag_labs_TC_L_002 = url_swag_labs_TC_L_001


// ============================================================
// 🔹 Test Parameters: TC_L_003 - Login with valid username and empty password
// ============================================================

// Element Locators
// These selectors are used to locate elements on the Swag Labs login page.
const element_button_login_TC_L_003 = element_button_login_TC_L_001
const element_input_username_TC_L_003 = `input[class="input_error form_input"][placeholder="Username"]`
const element_message_above_login_button_TC_L_003 = element_message_above_login_button_TC_L_001

// Test Data / Expected Values
// These are reference values used for assertions within the test case.
const expected_error_message_valid_username_and_empty_password_TC_L_003 = 'Epic sadface: Password is required'
const expected_input_valid_username_TC_L_003 = success_username

// Target URL
// URL of the application under test
const url_swag_labs_TC_L_003 = url_swag_labs_TC_L_001


// ============================================================
// 🔹 Test Parameters: TC_L_004 - Login with valid username and empty password
// ============================================================

// Element Locators
// These selectors are used to locate elements on the Swag Labs login page.
const element_button_login_TC_L_004 = element_button_login_TC_L_001
const element_input_username_TC_L_004 = element_input_username_TC_L_003
const element_input_password_TC_L_004 = element_input_password_TC_L_002

// Test Data / Expected Values
// These are reference values used for assertions within the test case.
const expected_input_valid_username_TC_L_004 = success_username
const expected_input_valid_password_TC_L_004 = success_password
const expected_url_main_page_TC_L_004 = 'https://www.saucedemo.com/inventory.html'

// Target URL
// URL of the application under test
const url_swag_labs_TC_L_004 = url_swag_labs_TC_L_001


// ============================================================
// 🔹 Test Parameters: TC_L_005 - Login with valid username and invalid password
// ============================================================

// Element Locators
// These selectors are used to locate elements on the Swag Labs login page.
const element_button_login_TC_L_005 = element_button_login_TC_L_001
const element_input_username_TC_L_005 = element_input_username_TC_L_003
const element_input_password_TC_L_005 = element_input_password_TC_L_002
const element_message_above_login_button_TC_L_005 = element_message_above_login_button_TC_L_002

// Test Data / Expected Values
// These are reference values used for assertions within the test case.
const expected_input_valid_username_TC_L_005 = success_username
const expected_input_invalid_password_TC_L_005 = fail_password
const expected_error_message_valid_username_and_invalid_password_TC_L_005 = 'Epic sadface: Username and password do not match any user in this service'

// Target URL
// URL of the application under test
const url_swag_labs_TC_L_005 = url_swag_labs_TC_L_001


// ============================================================
// 🔹 Test Parameters: TC_L_006 - Login with invalid username and valid password
// ============================================================

// Element Locators
// These selectors are used to locate elements on the Swag Labs login page.
const element_button_login_TC_L_006 = element_button_login_TC_L_001
const element_input_username_TC_L_006 = element_input_username_TC_L_003
const element_input_password_TC_L_006 = element_input_password_TC_L_002
const element_message_above_login_button_TC_L_006 = element_message_above_login_button_TC_L_002

// Test Data / Expected Values
// These are reference values used for assertions within the test case.
const expected_input_invalid_username_TC_L_006 = fail_username
const expected_input_valid_password_TC_L_006 = success_password
const expected_error_message_invalid_username_and_invalid_password_TC_L_006 = expected_error_message_valid_username_and_invalid_password_TC_L_005

// Target URL
// URL of the application under test
const url_swag_labs_TC_L_006 = url_swag_labs_TC_L_001




describe('TC_L_001_empty_username_and_empty_password', () => {
  beforeEach(() => {
    cy.visit(url_swag_labs_TC_L_001)
  })

  it('Should show massage "Epic sadface: Username is required"', () => {
    cy.get(element_button_login_TC_L_001).click()
    cy.get(element_message_above_login_button_TC_L_001).should("contain", 
      expected_error_message_empty_username_and_empty_password_TC_L_001)
  })
  
})

describe('TC_L_002_login_with_empty_username_and_valid_password', () => {
  beforeEach(() => {
    cy.visit(url_swag_labs_TC_L_002)
  })
  
  it(`Should have some password text in Password field`, () => {
    cy.get(element_input_password_TC_L_002).type(expected_input_valid_password_TC_L_002)
    cy.get(element_input_password_TC_L_002).should('be.visible').and('have.value',expected_input_valid_password_TC_L_002)
  })

  it(`Should display message "${expected_error_message_empty_username_and_valid_password_TC_L_002}"`, () => {
    cy.get(element_input_password_TC_L_002).type(expected_input_valid_password_TC_L_002)
    cy.get(element_button_login_TC_L_002).click()
    cy.get(element_message_above_login_button_TC_L_002).should('contain', expected_error_message_empty_username_and_valid_password_TC_L_002)
  })

})

describe('TC_L_003_login_with_valid_username_and_empty_password', () => {
  beforeEach(() => {
    cy.visit(url_swag_labs_TC_L_003)
  })
  
  it(`Should able to write "${expected_input_valid_username_TC_L_003}" and display "${expected_input_valid_username_TC_L_003}" in Username field`, () => {
    cy.get(element_input_username_TC_L_003).type(expected_input_valid_username_TC_L_003)
    cy.get(element_input_username_TC_L_003).should('be.visible').and('have.value',expected_input_valid_username_TC_L_003)
  })

  it(`Should display message "${expected_error_message_valid_username_and_empty_password_TC_L_003}"`, () => {
    cy.get(element_input_username_TC_L_003).type(expected_input_valid_username_TC_L_003)
    cy.get(element_button_login_TC_L_003).click()
    cy.get(element_message_above_login_button_TC_L_003).should('contain', expected_error_message_valid_username_and_empty_password_TC_L_003)
  })
})

describe('TC_L_004_login_with_valid_username_and_password', () => {
  beforeEach(() => {
    cy.visit(url_swag_labs_TC_L_004)
  })
  
  it(`Should able to write "${expected_input_valid_username_TC_L_004}" and display "${expected_input_valid_username_TC_L_004}" in Username field`, () => {
    cy.get(element_input_username_TC_L_004).type(expected_input_valid_username_TC_L_004)
    cy.get(element_input_username_TC_L_004).should('be.visible').and('have.value',expected_input_valid_username_TC_L_004)
  })

  it('Should able to login to the page "Swag Labs"', () => {
    cy.get(element_input_username_TC_L_004).type(expected_input_valid_username_TC_L_004)
    cy.get(element_input_password_TC_L_004).type(expected_input_valid_password_TC_L_004)
    cy.get(element_button_login_TC_L_004).click()
    cy.url().should('eq', expected_url_main_page_TC_L_004)
  })
})


describe('TC_L_005_login_with_valid_username_and_invalid_password', () => {
  beforeEach(() => {
    cy.visit(url_swag_labs_TC_L_005)
  })
  
  it(`Should able to write "${expected_input_valid_username_TC_L_005}" and display "${expected_input_valid_username_TC_L_005}" in Username field`, () => {
    cy.get(element_input_username_TC_L_005).type(expected_input_valid_username_TC_L_005)
    cy.get(element_input_username_TC_L_005).should('be.visible').and('have.value',expected_input_valid_username_TC_L_005)
  })

  it('Should able to login to the page "Swag Labs"', () => {
    cy.get(element_input_username_TC_L_005).type(expected_input_valid_username_TC_L_005)
    cy.get(element_input_password_TC_L_005).type(expected_input_invalid_password_TC_L_005)
    cy.get(element_button_login_TC_L_005).click()
    cy.get(element_message_above_login_button_TC_L_005).should('contain', expected_error_message_valid_username_and_invalid_password_TC_L_005)

  })
})

describe('TC_L_006_login_with_invalid_username_and_valid_password', () => {
  beforeEach(() => {
    cy.visit(url_swag_labs_TC_L_001)
  })
  
  it(`Should able to write "${expected_input_invalid_username_TC_L_006}" and display "${expected_input_invalid_username_TC_L_006}" in Username field`, () => {
    cy.get(element_input_username_TC_L_006).type(expected_input_invalid_username_TC_L_006)
    cy.get(element_input_username_TC_L_006).should('be.visible').and('have.value',expected_input_invalid_username_TC_L_006)
  })

  it('Should able to login to the page "Swag Labs"', () => {
    cy.get(element_input_username_TC_L_006).type(expected_input_invalid_username_TC_L_006)
    cy.get(element_input_password_TC_L_006).type(expected_input_valid_password_TC_L_006)
    cy.get(element_button_login_TC_L_006).click()
    cy.get(element_message_above_login_button_TC_L_006).should('contain', expected_error_message_invalid_username_and_invalid_password_TC_L_006)

  })

})
