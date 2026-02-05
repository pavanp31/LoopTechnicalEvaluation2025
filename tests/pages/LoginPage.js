class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('//*[@id="username"]'); // Selector notes: assuming standard form inputs
    this.passwordInput = page.locator('//*[@id="password"]');
    this.loginButton = page.locator('//*[@id="root"]/div/div/form/button'); // Selector notes: using text for button
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle'); // Wait for navigation
  }
}

module.exports = LoginPage;