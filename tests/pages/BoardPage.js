const { expect } = require('@playwright/test');

class BoardPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToBoard(boardName) {
    await this.page.locator(`//button/h2[contains(text(),"${boardName}")]`).click(); // Selector notes: assuming links with text

  }

  async verifyCardInColumnWithTags({ columnName, cardTitle, tags }) {
    // Look for column headers by text (headings that start with the column name)
    const column = this.page.locator('h1, h2, h3, h4, h5, h6').filter({ hasText: new RegExp(`^${columnName}`) });
    await expect(column).toBeVisible();

    // Look for card title as a heading
    const card = this.page.getByRole('heading', { name: cardTitle });
    await expect(card).toBeVisible('Card should be visible in the column');

    for (const tag of tags) {
      // Look for tag spans within the card's container
      const tagElement = this.page.locator('span').filter({ hasText: tag }).first();
      await expect(tagElement).toBeVisible(`Tag "${tag}" should be present on the card`);
    }
  }
}

module.exports = BoardPage;