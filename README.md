# Playwright Recipes

A collection of Playwright learning examples and test recipes.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (included with Node.js)

## Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/Shaina-Test/Playwright-Recipes.git
   cd Playwright-Recipes
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Install Playwright browsers (if not already installed):

   ```bash
   npx playwright install
   ```

## Usage

Because `playwright` is installed locally as a project dependency (`^1.65.1`), run Playwright CLI commands using `npx`:

- Check the installed Playwright version:

  ```bash
  npx playwright --version
  ```

- Run tests:

  ```bash
  npx playwright test
  ```

- View the HTML test report:

  ```bash
  npx playwright show-report
  ```

## Project Structure

- `src/day1.js` – Day 1 Playwright script
- `src/Day2.ts` – Day 2 TypeScript file
- `src/URLBasics.js` – Basic browser context and page navigation tests
- `package.json` – Project metadata and Playwright dependency
