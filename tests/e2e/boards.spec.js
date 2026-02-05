const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const LoginPage = require('../pages/LoginPage');
const BoardPage = require('../pages/BoardPage');

const testData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/tasks.json'), 'utf8'));
const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, '../../package.json'), 'utf8'));
const config = packageJson.config;

// Helper function to run board verification test
async function runBoardTest(boardPage, testId) {
  const data = testData.find(d => d.id === testId);
  if (!data) {
    throw new Error(`Test data not found for ID: ${testId}`);
  }

  await boardPage.navigateToBoard(data.board);
  await boardPage.verifyCardInColumnWithTags({
    columnName: data.column,
    cardTitle: data.title,
    tags: data.tags
  });
}

test.describe('Board Tests', () => {
  let loginPage;
  let boardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    boardPage = new BoardPage(page);

    await page.goto(config.baseUrl);
    await loginPage.login(config.testUser.username, config.testUser.password);
  });

  test('TC1 - Web Application - To Do - Implement user authentication', async ({ page }) => {
    await runBoardTest(boardPage, 'TC1');
  });

  test('TC2 - Web Application - To Do - Fix navigation bug', async ({ page }) => {
    await runBoardTest(boardPage, 'TC2');
  });

  test('TC3 - Web Application - In Progress - Design system updates', async ({ page }) => {
    await runBoardTest(boardPage, 'TC3');
  });

  test('TC4 - Mobile Application - To Do - Push notification system', async ({ page }) => {
    await runBoardTest(boardPage, 'TC4');
  });

  test('TC5 - Mobile Application - In Progress - Offline mode', async ({ page }) => {
    await runBoardTest(boardPage, 'TC5');
  });

  test('TC6 - Mobile Application - Done - App icon design', async ({ page }) => {
    await runBoardTest(boardPage, 'TC6');
  });
});