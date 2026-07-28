const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 412, height: 915 },
    deviceScaleFactor: 2.6,
  });
  const page = await context.newPage();

  console.log('Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000');

  // Wait for splash screen to finish (2.5 seconds)
  await page.waitForTimeout(3500);

  // 1. Capture Start Screen
  const path1 = 'C:\\Users\\Omar\\Desktop\\real_screenshot_1_start.png';
  await page.screenshot({ path: path1 });
  console.log('Captured:', path1);

  // 2. Click Play / Start Game button to capture GameScreen
  const playBtn = await page.$('.menu-buttons button.btn-primary');
  if (playBtn) {
    await playBtn.click();
    await page.waitForTimeout(1000);
    const path2 = 'C:\\Users\\Omar\\Desktop\\real_screenshot_2_gameplay.png';
    await page.screenshot({ path: path2 });
    console.log('Captured:', path2);
  }

  // 3. Click Home button in GameScreen to return to StartScreen, then open Roadmap
  const homeBtn = await page.$('#btn-home');
  if (homeBtn) {
    await homeBtn.click();
    await page.waitForTimeout(1000);
  }

  // Click Roadmap button (pill-btn or menu button)
  const roadmapBtn = await page.$('.menu-pill-buttons button:nth-child(1)');
  if (roadmapBtn) {
    await roadmapBtn.click();
    await page.waitForTimeout(1000);
    const path3 = 'C:\\Users\\Omar\\Desktop\\real_screenshot_3_roadmap.png';
    await page.screenshot({ path: path3 });
    console.log('Captured:', path3);
  }

  await browser.close();
  console.log('ALL REAL SCREENSHOTS CAPTURED SUCCESSFULLY!');
})();
