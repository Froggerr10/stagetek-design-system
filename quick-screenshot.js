// Quick screenshot tool using Puppeteer (more lightweight)
import puppeteer from 'puppeteer';

async function captureShowcaseScreenshots() {
  console.log('🎯 STAGETEK Quick Visual Audit - Starting...');

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: false,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    console.log('📍 Navigating to STAGETEK Showcase...');
    await page.goto('http://localhost:5173/dev-showcase-corporate.html', {
      waitUntil: 'networkidle0',
      timeout: 30000
    });

    // Wait for fonts and images
    await page.waitForTimeout(3000);

    console.log('📸 Capturing Desktop Light Mode...');
    await page.screenshot({
      path: 'stagetek-desktop-light.png',
      fullPage: true
    });

    // Try to find and click dark mode toggle
    console.log('🌙 Attempting to toggle dark mode...');
    const darkModeSelectors = [
      '[data-theme-toggle]',
      '.theme-toggle',
      '.dark-mode-toggle',
      'button:has-text("Dark")',
      'button:has-text("Theme")',
      '[onclick*="theme"]'
    ];

    let darkModeFound = false;
    for (const selector of darkModeSelectors) {
      try {
        const element = await page.$(selector);
        if (element) {
          await element.click();
          await page.waitForTimeout(1000);
          darkModeFound = true;
          console.log('✅ Dark mode activated');
          break;
        }
      } catch (e) {
        // Try next selector
      }
    }

    if (darkModeFound) {
      console.log('📸 Capturing Desktop Dark Mode...');
      await page.screenshot({
        path: 'stagetek-desktop-dark.png',
        fullPage: true
      });
    } else {
      console.log('⚠️ Dark mode toggle not found, skipping dark mode screenshot');
    }

    console.log('📱 Capturing Mobile View...');
    await page.setViewport({ width: 375, height: 812 });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: 'stagetek-mobile.png',
      fullPage: true
    });

    console.log('💻 Capturing Tablet View...');
    await page.setViewport({ width: 768, height: 1024 });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: 'stagetek-tablet.png',
      fullPage: true
    });

    // Capture specific sections
    await page.setViewport({ width: 1920, height: 1080 });

    console.log('📸 Capturing Header...');
    try {
      const header = await page.$('.header, .navbar, header');
      if (header) {
        await header.screenshot({ path: 'stagetek-header-section.png' });
      }
    } catch (e) {
      console.log('⚠️ Header section not found');
    }

    // Get page info
    const title = await page.title();
    const url = await page.url();

    console.log('📊 Audit Information:');
    console.log(`Title: ${title}`);
    console.log(`URL: ${url}`);

    // Check for missing images
    const brokenImages = await page.evaluate(() => {
      const images = Array.from(document.querySelectorAll('img'));
      return images.filter(img => !img.complete || img.naturalWidth === 0).length;
    });

    const report = {
      timestamp: new Date().toISOString(),
      title,
      url,
      brokenImages,
      darkModeToggleFound: darkModeFound,
      screenshotsCaptured: [
        'stagetek-desktop-light.png',
        ...(darkModeFound ? ['stagetek-desktop-dark.png'] : []),
        'stagetek-mobile.png',
        'stagetek-tablet.png',
        'stagetek-header-section.png'
      ]
    };

    console.log('\n📋 Quick Audit Report:');
    console.log(JSON.stringify(report, null, 2));

    console.log('\n✅ Screenshots captured successfully!');
    console.log('📁 Files created:');
    report.screenshotsCaptured.forEach(file => console.log(`  - ${file}`));

  } catch (error) {
    console.error('💥 Error during screenshot capture:', error.message);

    // Try to capture error state
    try {
      const page = await browser.newPage();
      await page.goto('http://localhost:5173/dev-showcase-corporate.html');
      await page.screenshot({ path: 'stagetek-error-state.png' });
      console.log('📸 Error state screenshot saved');
    } catch (errorScreenshotFail) {
      console.error('Failed to capture error screenshot');
    }
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

// Run the quick audit
captureShowcaseScreenshots().catch(console.error);