# Accessibility Audit Reports

This directory contains accessibility audit reports generated for sv.siman.com using axe-core and Playwright.

## Overview

Accessibility audits are performed to ensure websites comply with WCAG (Web Content Accessibility Guidelines) standards, making them accessible to users with disabilities.

## Files

- **`sv-siman-audit-YYYY-MM-DD.json`** - Raw JSON output from axe-core scan
- **`sv-siman-audit-YYYY-MM-DD.md`** - Comprehensive markdown report with:
  - Executive summary
  - Detailed issue descriptions
  - Compliance levels (WCAG 2.0, 2.1, 2.2)
  - Recommendations
  - Action items for developers
  - Test cases for Playwright

## Running an Audit

To perform a new accessibility audit:

```bash
npm run scan:a11y
```

This will:
1. Navigate to https://sv.siman.com/
2. Wait for the page to fully load
3. Run axe-core accessibility scan with all WCAG tags
4. Save raw results as JSON in this directory

## Generating a Report

After running a scan, generate a comprehensive markdown report:

```bash
npm run generate:report
```

This will:
1. Read the most recent audit JSON file
2. Process violations and categorize them
3. Calculate compliance percentages
4. Generate recommendations and action items
5. Create test cases for Playwright
6. Save the report as a markdown file

## Understanding the Reports

### Executive Summary

The executive summary provides a high-level overview:
- Total number of violations found
- Breakdown by severity (Critical, Serious, Moderate, Minor)
- Overall compliance status

### Compliance Levels

Reports show compliance percentages for:
- **WCAG 2.0** - Level A, AA, AAA
- **WCAG 2.1** - Level A, AA, AAA  
- **WCAG 2.2** - Level A, AA, AAA
- **Section 508** compliance

### Issues Found

Each violation includes:
- **ID**: Unique identifier for the violation type
- **Severity**: Impact level (critical, serious, moderate, minor)
- **Description**: What the issue is
- **WCAG Level**: Which WCAG success criteria are violated
- **Affected Elements**: Number of instances and selectors
- **Recommendations**: How to fix the issue
- **Help URL**: Link to detailed documentation

### Recommendations

Recommendations are prioritized by severity and include:
- Specific fixes for each violation type
- Code examples where applicable
- Best practices references

### Action Items

A developer-friendly checklist with:
- Prioritized tasks
- Estimated effort levels
- Links to specific violations

### Test Cases

Ready-to-use Playwright test cases that:
- Test for specific violations
- Can be integrated into CI/CD pipelines
- Prevent regression of fixed issues

## Using the Test Cases

The generated test cases are available in `tests/accessibility.spec.ts`. Run them with:

```bash
npm test
```

Or run specific tests:

```bash
npx playwright test accessibility.spec.ts
```

## WCAG Guidelines Reference

For detailed information about WCAG guidelines, refer to:
- [WCAG 2.0 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/?versions=2.0)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/?versions=2.1)
- [WCAG 2.2 Guidelines](https://www.w3.org/WAI/WCAG22/quickref/)
- [Digital A11y Cheat Sheets](https://www.digitala11y.com/accessibility-cheat-sheets/)

## Best Practices

1. **Run audits regularly** - Schedule audits as part of your development workflow
2. **Fix critical issues first** - Prioritize critical and serious violations
3. **Test after fixes** - Re-run audits to verify fixes
4. **Integrate into CI/CD** - Add accessibility tests to your continuous integration pipeline
5. **Monitor trends** - Track compliance over time to ensure improvements

## Tools Used

- **axe-core**: Accessibility testing engine
- **Playwright**: Browser automation framework
- **@axe-core/playwright**: Integration of axe-core with Playwright

## Support

For questions or issues with accessibility audits:
- Review the [axe-core documentation](https://github.com/dequelabs/axe-core)
- Check [Playwright accessibility testing guide](https://playwright.dev/docs/accessibility-testing)
- Consult WCAG guidelines for detailed requirements

