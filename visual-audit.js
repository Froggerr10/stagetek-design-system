import { chromium } from 'playwright';
import fs from 'fs';

async function auditStagetkShowcase() {
  console.log('🎯 STAGETEK Visual Audit - Starting...');

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1
  });

  const page = await context.newPage();

  try {
    console.log('📍 Navigating to STAGETEK Showcase...');
    await page.goto('http://localhost:5173/dev-showcase-corporate.html', {
      waitUntil: 'networkidle',
      timeout: 30000
    });

    // Wait for page to fully load
    await page.waitForTimeout(2000);

    console.log('📸 Capturing Full Page Screenshot...');
    await page.screenshot({
      path: 'stagetek-showcase-full.png',
      fullPage: true
    });

    console.log('📸 Capturing Header Section...');
    const header = page.locator('.header, .navbar');
    await header.first().screenshot({ path: 'stagetek-header.png' });

    console.log('📸 Capturing Component Sections...');

    // Capture each section
    const sections = [
      { selector: '.hero-section', name: 'hero' },
      { selector: '[data-section="atoms"]', name: 'atoms' },
      { selector: '[data-section="molecules"]', name: 'molecules' },
      { selector: '[data-section="organisms"]', name: 'organisms' },
    ];

    for (const section of sections) {
      try {
        const element = page.locator(section.selector);
        if (await element.count() > 0) {
          await element.first().screenshot({ path: `stagetek-${section.name}.png` });
          console.log(`✅ Captured ${section.name} section`);
        }
      } catch (error) {
        console.log(`⚠️ Could not capture ${section.name}: ${error.message}`);
      }
    }

    console.log('🌙 Testing Dark Mode...');

    // Toggle to dark mode
    const darkModeToggle = page.locator('[data-theme-toggle], .theme-toggle, .dark-mode-toggle');
    if (await darkModeToggle.count() > 0) {
      await darkModeToggle.first().click();
      await page.waitForTimeout(1000);

      await page.screenshot({
        path: 'stagetek-showcase-dark.png',
        fullPage: true
      });
      console.log('📸 Dark mode screenshot captured');
    }

    console.log('📱 Testing Mobile View...');
    await page.setViewportSize({ width: 375, height: 812 });
    await page.waitForTimeout(1000);

    await page.screenshot({
      path: 'stagetek-showcase-mobile.png',
      fullPage: true
    });

    console.log('💻 Testing Tablet View...');
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(1000);

    await page.screenshot({
      path: 'stagetek-showcase-tablet.png',
      fullPage: true
    });

    console.log('🔍 Analyzing Page Elements...');

    // Extract key information
    const pageTitle = await page.title();
    const logoCount = await page.locator('img[alt*="STAGETEK"], img[src*="stagetek"]').count();
    const buttonCount = await page.locator('button, .btn, .stagetek-btn').count();
    const componentCount = await page.locator('.component-example, .stagetek-badge, .stagetek-btn').count();

    const auditReport = {
      timestamp: new Date().toISOString(),
      pageTitle,
      logoCount,
      buttonCount,
      componentCount,
      viewport: await page.viewportSize(),
      url: page.url(),
      issues: []
    };

    // Check for common issues
    const missingLogos = await page.locator('img[alt*="STAGETEK"]:not([src])').count();
    if (missingLogos > 0) {
      auditReport.issues.push(`❌ ${missingLogos} logo(s) missing src attribute`);
    }

    const brokenImages = await page.locator('img').evaluateAll(imgs =>
      imgs.filter(img => !img.complete || img.naturalWidth === 0).length
    );
    if (brokenImages > 0) {
      auditReport.issues.push(`❌ ${brokenImages} broken image(s) detected`);
    }

    console.log('📊 Audit Report:');
    console.log(JSON.stringify(auditReport, null, 2));

    // Save report
    fs.writeFileSync('stagetek-audit-report.json', JSON.stringify(auditReport, null, 2));

    console.log('✅ Visual Audit Complete!');
    console.log('📁 Screenshots saved:');
    console.log('  - stagetek-showcase-full.png (Desktop Light)');
    console.log('  - stagetek-showcase-dark.png (Desktop Dark)');
    console.log('  - stagetek-showcase-mobile.png (Mobile)');
    console.log('  - stagetek-showcase-tablet.png (Tablet)');
    console.log('  - stagetek-header.png (Header Section)');
    console.log('📋 Report saved: stagetek-audit-report.json');

  } catch (error) {
    console.error('💥 Error during audit:', error.message);

    // Emergency screenshot
    try {
      await page.screenshot({ path: 'stagetek-error-screenshot.png' });
      console.log('📸 Error screenshot saved: stagetek-error-screenshot.png');
    } catch (screenshotError) {
      console.error('Failed to capture error screenshot:', screenshotError.message);
    }
  } finally {
    await browser.close();
  }
}

// Run the audit
auditStagetkShowcase().catch(console.error);