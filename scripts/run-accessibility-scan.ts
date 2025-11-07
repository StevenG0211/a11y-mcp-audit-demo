import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import * as fs from 'fs';
import * as path from 'path';

async function runAccessibilityScan() {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  
  try {
    console.log('Navigating to https://sv.siman.com/...');
    await page.goto('https://sv.siman.com/', { waitUntil: 'networkidle' });
    
    // Wait for dynamic content to load
    await page.waitForTimeout(5000);
    
    console.log('Running accessibility scan...');
    const results = await new AxeBuilder({ page })
      .withTags([
        'wcag2a', 'wcag2aa', 'wcag2aaa',
        'wcag21a', 'wcag21aa', 'wcag21aaa',
        'wcag22a', 'wcag22aa', 'wcag22aaa',
        'section508',
        'cat.aria', 'cat.color', 'cat.forms', 'cat.keyboard',
        'cat.language', 'cat.name-role-value', 'cat.parsing',
        'cat.semantics', 'cat.sensory-and-visual-cues',
        'cat.structure', 'cat.tables', 'cat.text-alternatives',
        'cat.time-and-media'
      ])
      .analyze();
    
    // Ensure audits directory exists
    const auditsDir = path.join(__dirname, '..', 'audits');
    if (!fs.existsSync(auditsDir)) {
      fs.mkdirSync(auditsDir, { recursive: true });
    }
    
    // Save raw results as JSON
    const timestamp = new Date().toISOString().split('T')[0];
    const jsonPath = path.join(auditsDir, `sv-siman-audit-${timestamp}.json`);
    fs.writeFileSync(jsonPath, JSON.stringify(results, null, 2));
    console.log(`Raw results saved to ${jsonPath}`);
    
    return results;
  } finally {
    await browser.close();
  }
}

runAccessibilityScan()
  .then((results) => {
    console.log(`\nScan complete! Found ${results.violations.length} violations.`);
    process.exit(0);
  })
  .catch((error) => {
    console.error('Error running scan:', error);
    process.exit(1);
  });

