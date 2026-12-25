let playwrightMod;
try {
  playwrightMod = await import('@playwright/test');
} catch {
  playwrightMod = await import('../../node_modules/@playwright/test/index.js');
}

const playwright = playwrightMod.default ?? playwrightMod;
const { test, expect } = playwright;

test('renders cleanly with zero errors and no horizontal overflow', async ({ page }) => {
  const consoleErrors = [];
  const pageErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));

  await page.goto('/');
  await expect(page.getByRole('heading', { name: "Today's Drill" })).toBeVisible();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= document.documentElement.clientWidth
  );
  expect(overflow).toBe(true);
  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test('records drill results across reload in Weak-Spot Radar', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Start session' }).click();

  await expect(page.locator('.question-prompt')).toBeVisible();
  await page.locator('.option-btn').first().click();
  await expect(page.locator('.feedback-banner')).toBeVisible();
  await page.getByRole('button', { name: 'Next question' }).click();

  await page.locator('.option-btn').nth(1).click();
  await expect(page.locator('.feedback-banner')).toBeVisible();

  await page.reload();
  await page.getByRole('button', { name: /Weak-Spot Radar/ }).click();
  await expect(page.getByRole('heading', { name: 'Weak-Spot Radar' })).toBeVisible();
  await expect(page.locator('.topic-card')).toHaveCount(20);
});

test('logs an offline paper mistake and toggles Weekly Pack Practice vs Answer Key', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: '+ Log paper mistake' }).click();
  await expect(page.getByRole('heading', { name: 'Log Paper or App Mistake' })).toBeVisible();

  await page.getByLabel('Where did this come from?').fill('AE Tuition Book 4');
  await page.getByLabel('What to practise (optional)').fill('Remember to simplify final fraction');
  await page.getByRole('button', { name: 'Save mistake to Radar' }).click();

  await page.getByRole('button', { name: /Weak-Spot Radar/ }).click();
  await expect(page.locator('.mistake-item')).toContainText('AE Tuition Book 4');

  await page.getByRole('button', { name: 'Weekly Pack (PDF)' }).click();
  await expect(page.locator('.pack-practice-section')).toBeVisible();
  await expect(page.locator('.answer-key-section')).toBeHidden();
  await expect(page.locator('#printable-pack')).toContainText('Paper mistakes to revisit');

  await page.getByRole('button', { name: 'Parent answer key' }).click();
  await expect(page.locator('.pack-practice-section')).toBeHidden();
  await expect(page.locator('.answer-key-section')).toBeVisible();
  await expect(page.locator('.coaching-tips-box')).toBeVisible();
});

test('print media honours Practice + Answer key, Practice only, and Answer key only', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Weekly Pack (PDF)' }).click();

  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.pack-practice-section')).toBeVisible();
  await expect(page.locator('.answer-key-section')).toBeVisible();

  await page.emulateMedia({ media: 'screen' });
  await page.getByLabel('Print version').selectOption('practice');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.pack-practice-section')).toBeVisible();
  await expect(page.locator('.answer-key-section')).toBeHidden();

  await page.emulateMedia({ media: 'screen' });
  await page.getByLabel('Print version').selectOption('answers');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.pack-practice-section')).toBeHidden();
  await expect(page.locator('.answer-key-section')).toBeVisible();
});

test('Record paper score updates Weak-Spot Radar and Family Hub Recent Drills', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Weekly Pack (PDF)' }).click();
  await page.getByRole('button', { name: 'Record paper score' }).click();
  await expect(page.getByRole('heading', { name: 'Record Paper Pack Score' })).toBeVisible();

  // Mark question 1 as Missed
  await page.locator('.record-pack-row').first().getByText('Missed').click();
  await page.getByRole('button', { name: 'Save score to Radar' }).click();

  await expect(page.getByRole('heading', { name: 'Record Paper Pack Score' })).toBeHidden();
  await expect(page.locator('#radar-badge')).toContainText('1');
  await page.getByRole('button', { name: 'Family Hub' }).click();
  await expect(page.locator('.history-table')).toContainText('paper-pack');
  await expect(page.locator('.history-table')).toContainText('14 / 15');
});

test('11+ pacing timer shows live pace pill and Retry missed questions launches retry drill', async ({ page }) => {
  await page.goto('/');
  // Set daily goal to 5 so finishing a drill is fast
  await page.getByRole('button', { name: 'Parent Desk' }).click();
  await page.getByLabel('Daily drill goal').selectOption('5');
  await page.getByRole('button', { name: 'Save profile changes' }).click();
  await page.keyboard.press('Escape');

  await page.getByLabel('11+ pacing timer').check();
  await page.getByRole('button', { name: 'Start session' }).click();
  await expect(page.locator('#drill-pace-pill')).toBeVisible();
  await expect(page.locator('#drill-pace-pill')).toContainText('Pace:');

  let wrongCount = 0;
  for (let i = 0; i < 5; i += 1) {
    await page.locator('.option-btn').first().click();
    const bannerClass = await page.locator('.feedback-banner').getAttribute('class');
    if (bannerClass && bannerClass.includes('is-wrong')) wrongCount += 1;
    const btnName = i === 4 ? 'Finish drill' : 'Next question';
    await page.getByRole('button', { name: btnName }).click();
  }

  await expect(page.getByRole('heading', { name: /Great work!/ })).toBeVisible();
  await expect(page.locator('#drill-stage')).toContainText('Average pace:');

  if (wrongCount > 0) {
    await page.locator('#summary-retry-missed-btn').click();
    await expect(page.locator('.drill-progress-row')).toContainText(`Question 1 of ${wrongCount}`);
  }
});

test('Parent Desk edits active profile, creates, switches, and deletes non-active profile', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Parent Desk' }).click();
  await expect(page.getByRole('heading', { name: 'Parent Desk' })).toBeVisible();

  await page.getByLabel('Profile name').fill('Aarav');
  await page.getByLabel('Daily drill goal').selectOption('5');
  await page.getByRole('button', { name: 'Save profile changes' }).click();
  await expect(page.locator('#profile-pill')).toContainText('Aarav');

  await page.getByLabel("Child's first name or nickname").fill('Maya');
  await page.locator('#new-profile-year').selectOption('year4');
  await page.getByRole('button', { name: 'Add & switch profile' }).click();
  await expect(page.locator('#profile-pill')).toContainText('Maya · Year 4');

  // Delete Aarav (non-active) via confirmation dialog
  await page.getByRole('button', { name: 'Delete profile Aarav' }).click();
  await expect(page.getByRole('heading', { name: 'Delete learner profile?' })).toBeVisible();
  await page.getByRole('button', { name: 'Delete profile', exact: true }).click();
  await expect(page.locator('#profile-list')).not.toContainText('Aarav');

  await page.keyboard.press('Escape');
  await expect(page.getByRole('heading', { name: 'Parent Desk' })).toBeHidden();
});

test('SVG diagrams render in drill and Weekly Pack without overflow', async ({ page }) => {
  const consoleErrors = [];
  const pageErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));

  await page.goto('/');
  await page.getByRole('button', { name: 'Choose Subject' }).click();
  await page.locator('#drill-subject-select').selectOption('maths');
  await page.locator('#drill-topic-select').selectOption('geometry-measure');
  await page.getByRole('button', { name: 'Start session' }).click();

  // Check overflow and inspect questions until at least one diagram renders
  let sawDiagram = false;
  for (let i = 0; i < 10; i += 1) {
    if ((await page.locator('.question-diagram svg').count()) > 0) {
      sawDiagram = true;
      break;
    }
    await page.locator('.option-btn').first().click();
    const nextBtn = page.getByRole('button', { name: 'Next question' });
    if ((await nextBtn.count()) === 0) break;
    await nextBtn.click();
  }
  expect(sawDiagram).toBe(true);

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= document.documentElement.clientWidth
  );
  expect(overflow).toBe(true);
  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test('Family Hub companion links point to verified live URLs at root localhost', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Family Hub' }).click();
  await expect(page.getByRole('heading', { name: 'Family Hub' })).toBeVisible();

  const links = page.locator('.companion-card a');
  await expect(links).toHaveCount(6);

  const count = await links.count();
  for (let i = 0; i < count; i += 1) {
    const link = links.nth(i);
    const href = await link.getAttribute('href');
    const target = await link.getAttribute('target');
    expect(href).toMatch(/^https:\/\/(sahirvhora\.github\.io\/.+|kiddo-workbook\.vercel\.app)\/$/);
    expect(target).toBe('_blank');
  }
});
