# Accessibility Audit Report - sv.siman.com

**Audit Date:** 11/6/2025, 9:41:52 PM  
**URL:** https://sv.siman.com/  
**Tool:** axe-core 4.11.0

---

## Executive Summary

This accessibility audit identified **10 violations** across the homepage of sv.siman.com.

### Severity Breakdown
- **Critical:** 1
- **Serious:** 4
- **Moderate:** 5
- **Minor:** 0

## Compliance Levels

### WCAG 2.0 Compliance
- **Level A:** 96% compliant
- **Level AA:** 100% compliant
- **Level AAA:** 99% compliant

### WCAG 2.1 Compliance
- **Level A:** 100% compliant
- **Level AA:** 100% compliant
- **Level AAA:** 100% compliant

### WCAG 2.2 Compliance
- **Level A:** 100% compliant
- **Level AA:** 100% compliant
- **Level AAA:** 100% compliant

## Issues Found

### 1. image-alt (CRITICAL)

**Description:** Ensure <img> elements have alternative text or a role of none or presentation

**Help:** Images must have alternative text

**WCAG Level:** WCAG 2.0 A

**Affected Elements:** 2 instances

**Example Elements:**

1. Selector: `.Imagen-1 > img[loading="lazy"]`
   HTML: `<img src="https://siman.vtexassets.com/assets/vtex.file-manager-graphql/images/6d52aa6e-f0e9-4827-b5...`

2. Selector: `.Imagen-2 > img[loading="lazy"]`
   HTML: `<img src="https://siman.vtexassets.com/assets/vtex.file-manager-graphql/images/7dd77755-ef46-4b7f-a8...`

**Recommendation:** Add descriptive alt text to all images that convey meaning. Use empty alt="" for decorative images.

**Help URL:** https://dequeuniversity.com/rules/axe/4.11/image-alt?application=playwright

---

### 2. aria-command-name (SERIOUS)

**Description:** Ensure every ARIA button, link and menuitem has an accessible name

**Help:** ARIA commands must have an accessible name

**WCAG Level:** WCAG 2.0 A

**Affected Elements:** 2 instances

**Example Elements:**

1. Selector: `.full-ancho-carrusel > .pause__container[role="button"]`
   HTML: `<div class="pause__container" style="background-color:#000000" role="button" tabindex="0">`

2. Selector: `.vtex-render__container-id-contador-titles-down-1224 > .contador__seo > .pause__container[role="button"]`
   HTML: `<div class="pause__container" style="background-color:#000000" role="button" tabindex="0">`

**Recommendation:** Add an accessible name to ARIA commands using aria-label, aria-labelledby, or visible text content.

**Help URL:** https://dequeuniversity.com/rules/axe/4.11/aria-command-name?application=playwright

---

### 3. aria-hidden-focus (SERIOUS)

**Description:** Ensure aria-hidden elements are not focusable nor contain focusable elements

**Help:** ARIA hidden element must not be focusable or contain focusable elements

**WCAG Level:** WCAG 2.0 A

**Affected Elements:** 35 instances

**Example Elements:**

1. Selector: `.siman-minicart-custom-3-x-openIconContainer`
   HTML: `<div role="presentation" aria-hidden="true" class="pa4 pointer siman-minicart-custom-3-x-openIconCon...`

2. Selector: `.full-ancho-carrusel > .slider.variable-width.slick-slider > .slick-list > .slick-track > .slick-cloned.slick-slide[data-index="-1"]`
   HTML: `<div data-index="-1" tabindex="-1" class="slick-slide slick-cloned" aria-hidden="true" style="width:...`

3. Selector: `.full-ancho-carrusel > .slider.variable-width.slick-slider > .slick-list > .slick-track > .slick-slide[data-index="0"][aria-hidden="true"]`
   HTML: `<div data-index="0" class="slick-slide" tabindex="-1" aria-hidden="true" style="outline: none; width...`

*... and 32 more instance(s)*

**Recommendation:** Review the aria-hidden-focus rule and follow the guidance at https://dequeuniversity.com/rules/axe/4.11/aria-hidden-focus?application=playwright

**Help URL:** https://dequeuniversity.com/rules/axe/4.11/aria-hidden-focus?application=playwright

---

### 4. color-contrast-enhanced (SERIOUS)

**Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds

**Help:** Elements must meet enhanced color contrast ratio thresholds

**WCAG Level:** WCAG 2.0 AAA

**Affected Elements:** 63 instances

**Example Elements:**

1. Selector: `div[aria-label="La diapositiva actual es1 de15"] > .vtex-slider-layout-0-x-slideChildrenContainer--shelf.vtex-slider-layout-0-x-slideChildrenContainer--braindwux2.vtex-slider-layout-0-x-slideChildrenContainer > .vtex-product-summary-2-x-container.vtex-product-summary-2-x-containerNormal.br3 > .vtex-product-summary-2-x-clearLink.flex-column.h-100 > article > .vtex-flex-layout-0-x-flexRow[aria-label="Sección fila"] > .vtex-store-components-3-x-container.ph3.ph5-m > .justify-start.mt0.mb0 > .vtex-flex-layout-0-x-stretchChildrenWidth.items-stretch.pr0 > .vtex-flex-layout-0-x-flexCol.ml0.mr0 > .vtex-flex-layout-0-x-flexColChild.pb0:nth-child(3) > .product-container.grid > .content > .header > .info > .generals > .sell-by-block`
   HTML: `<p class="sell-by-block">Vendido por <b>Siman</b></p>`

2. Selector: `div[aria-label="La diapositiva actual es1 de15"] > .vtex-slider-layout-0-x-slideChildrenContainer--shelf.vtex-slider-layout-0-x-slideChildrenContainer--braindwux2.vtex-slider-layout-0-x-slideChildrenContainer > .vtex-product-summary-2-x-container.vtex-product-summary-2-x-containerNormal.br3 > .vtex-product-summary-2-x-clearLink.flex-column.h-100 > article > .vtex-flex-layout-0-x-flexRow[aria-label="Sección fila"] > .vtex-store-components-3-x-container.ph3.ph5-m > .justify-start.mt0.mb0 > .vtex-flex-layout-0-x-stretchChildrenWidth.items-stretch.pr0 > .vtex-flex-layout-0-x-flexCol.ml0.mr0 > .vtex-flex-layout-0-x-flexColChild.pb0:nth-child(3) > .product-container.grid > .content > .header > .info > .generals > .sell-by-block > b`
   HTML: `<b>Siman</b>`

3. Selector: `.vtex-product-price-1-x-listPriceValue.strike > .vtex-product-price-1-x-currencyContainer > .vtex-product-price-1-x-currencyInteger:nth-child(4)`
   HTML: `<span class="vtex-product-price-1-x-currencyInteger">279</span>`

*... and 60 more instance(s)*

**Recommendation:** Review the color-contrast-enhanced rule and follow the guidance at https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright

**Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright

---

### 5. link-name (SERIOUS)

**Description:** Ensure links have discernible text

**Help:** Links must have discernible text

**WCAG Level:** WCAG 2.0 A

**Affected Elements:** 2 instances

**Example Elements:**

1. Selector: `.Imagen-1`
   HTML: `<a class="Imagen-1 image-title-container-relative" href="/25483?map=productClusterIds&order=OrderByT...`

2. Selector: `.Imagen-2`
   HTML: `<a class="Imagen-2 image-title-container-relative" href="/25482?map=productClusterIds&order=&utm_sou...`

**Recommendation:** Ensure all links have descriptive text that makes sense out of context.

**Help URL:** https://dequeuniversity.com/rules/axe/4.11/link-name?application=playwright

---

### 6. heading-order (MODERATE)

**Description:** Ensure the order of headings is semantically correct

**Help:** Heading levels should only increase by one

**WCAG Level:** WCAG 2.1 A

**Affected Elements:** 1 instance

**Example Elements:**

1. Selector: `.full-ancho-carrusel > .slider.variable-width.slick-slider > .slick-list > .slick-track > .slick-current.slick-active[data-index="2"] > div > .slide__seo > .contador__seo__titles > h3`
   HTML: `<h3 style="color:#000000;margin:0px;margin-bottom:8px;font-size:30px;font-weight:700;font-family:Rob...`

**Recommendation:** Use heading elements (h1-h6) in sequential order without skipping levels.

**Help URL:** https://dequeuniversity.com/rules/axe/4.11/heading-order?application=playwright

---

### 7. landmark-complementary-is-top-level (MODERATE)

**Description:** Ensure the complementary landmark or aside is at top level

**Help:** Aside should not be contained in another landmark

**WCAG Level:** WCAG 2.1 A

**Affected Elements:** 1 instance

**Example Elements:**

1. Selector: `aside`
   HTML: `<aside class="siman-minicart-custom-3-x-minicartWrapperContainer relative fr flex items-center">`

**Recommendation:** Review the landmark-complementary-is-top-level rule and follow the guidance at https://dequeuniversity.com/rules/axe/4.11/landmark-complementary-is-top-level?application=playwright

**Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-complementary-is-top-level?application=playwright

---

### 8. landmark-one-main (MODERATE)

**Description:** Ensure the document has a main landmark

**Help:** Document should have one main landmark

**WCAG Level:** WCAG 2.1 A

**Affected Elements:** 1 instance

**Example Elements:**

1. Selector: `html`
   HTML: `<html lang="es-SV">`

**Recommendation:** Ensure the page has one main landmark or use aria-label to distinguish multiple main regions.

**Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright

---

### 9. landmark-unique (MODERATE)

**Description:** Ensure landmarks are unique

**Help:** Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

**WCAG Level:** WCAG 2.1 A

**Affected Elements:** 2 instances

**Example Elements:**

1. Selector: `#slider-items-myf2471`
   HTML: `<section aria-label="slider" id="slider-items-myf2471" style="touch-action:pan-y" class="w-100 flex ...`

2. Selector: `.vtex-menu-2-x-menuContainerNav`
   HTML: `<nav class="vtex-menu-2-x-menuContainerNav">`

**Recommendation:** Review the landmark-unique rule and follow the guidance at https://dequeuniversity.com/rules/axe/4.11/landmark-unique?application=playwright

**Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-unique?application=playwright

---

### 10. region (MODERATE)

**Description:** Ensure all page content is contained by landmarks

**Help:** All page content should be contained by landmarks

**WCAG Level:** WCAG 2.1 A

**Affected Elements:** 22 instances

**Example Elements:**

1. Selector: `div > h2`
   HTML: `<h2>Este sitio web utiliza cookies</h2>`

2. Selector: `#cookiesAgreement > div > p`
   HTML: `<p>`

3. Selector: `.vtex-render__container-id-hidden-h1-titles-down-1224`
   HTML: `<div class="vtex-render__container-id-hidden-h1-titles-down-1224">`

*... and 19 more instance(s)*

**Recommendation:** Ensure all page content is contained within landmarks (main, nav, aside, etc.).

**Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright

---

## Recommendations

### Priority Fixes (by Severity)

#### CRITICAL Issues

- **image-alt**: Add descriptive alt text to all images that convey meaning. Use empty alt="" for decorative images.

#### SERIOUS Issues

- **aria-command-name**: Add an accessible name to ARIA commands using aria-label, aria-labelledby, or visible text content.
- **aria-hidden-focus**: Review the aria-hidden-focus rule and follow the guidance at https://dequeuniversity.com/rules/axe/4.11/aria-hidden-focus?application=playwright
- **color-contrast-enhanced**: Review the color-contrast-enhanced rule and follow the guidance at https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **link-name**: Ensure all links have descriptive text that makes sense out of context.

#### MODERATE Issues

- **heading-order**: Use heading elements (h1-h6) in sequential order without skipping levels.
- **landmark-complementary-is-top-level**: Review the landmark-complementary-is-top-level rule and follow the guidance at https://dequeuniversity.com/rules/axe/4.11/landmark-complementary-is-top-level?application=playwright
- **landmark-one-main**: Ensure the page has one main landmark or use aria-label to distinguish multiple main regions.
- **landmark-unique**: Review the landmark-unique rule and follow the guidance at https://dequeuniversity.com/rules/axe/4.11/landmark-unique?application=playwright
- **region**: Ensure all page content is contained within landmarks (main, nav, aside, etc.).

## Action Items for Developers

Use this checklist to track progress on fixing accessibility issues:

1. [ ] [CRITICAL] Fix image-alt: Images must have alternative text (1 instance) - Effort: High
2. [ ] [SERIOUS] Fix aria-command-name: ARIA commands must have an accessible name (1 instance) - Effort: Medium
3. [ ] [SERIOUS] Fix aria-hidden-focus: ARIA hidden element must not be focusable or contain focusable elements (1 instance) - Effort: Medium
4. [ ] [SERIOUS] Fix color-contrast-enhanced: Elements must meet enhanced color contrast ratio thresholds (1 instance) - Effort: Medium
5. [ ] [SERIOUS] Fix link-name: Links must have discernible text (1 instance) - Effort: Medium
6. [ ] [MODERATE] Fix heading-order: Heading levels should only increase by one (1 instance) - Effort: Low
7. [ ] [MODERATE] Fix landmark-complementary-is-top-level: Aside should not be contained in another landmark (1 instance) - Effort: Low
8. [ ] [MODERATE] Fix landmark-one-main: Document should have one main landmark (1 instance) - Effort: Low
9. [ ] [MODERATE] Fix landmark-unique: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination (1 instance) - Effort: Low
10. [ ] [MODERATE] Fix region: All page content should be contained by landmarks (1 instance) - Effort: Low

---

## Initial Test Cases for Playwright

The following test cases can be added to your Playwright test suite to prevent regression:

```typescript
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('should not have aria-command-name violations (WCAG 2.0 A)', async ({ page }) => {
  await page.goto('https://sv.siman.com/');
  await page.waitForLoadState('networkidle');
  
  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag412'])
    .analyze();
  
  const violations = accessibilityScanResults.violations.filter(
    v => v.id === 'aria-command-name'
  );
  
  expect(violations).toHaveLength(0);
});

test('should not have aria-hidden-focus violations (WCAG 2.0 A)', async ({ page }) => {
  await page.goto('https://sv.siman.com/');
  await page.waitForLoadState('networkidle');
  
  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag412'])
    .analyze();
  
  const violations = accessibilityScanResults.violations.filter(
    v => v.id === 'aria-hidden-focus'
  );
  
  expect(violations).toHaveLength(0);
});

test('should not have color-contrast-enhanced violations (WCAG 2.0 AAA)', async ({ page }) => {
  await page.goto('https://sv.siman.com/');
  await page.waitForLoadState('networkidle');
  
  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(['wcag2aaa', 'wcag146'])
    .analyze();
  
  const violations = accessibilityScanResults.violations.filter(
    v => v.id === 'color-contrast-enhanced'
  );
  
  expect(violations).toHaveLength(0);
});

test('should not have heading-order violations (WCAG 2.1 A)', async ({ page }) => {
  await page.goto('https://sv.siman.com/');
  await page.waitForLoadState('networkidle');
  
  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags([''])
    .analyze();
  
  const violations = accessibilityScanResults.violations.filter(
    v => v.id === 'heading-order'
  );
  
  expect(violations).toHaveLength(0);
});

test('should not have image-alt violations (WCAG 2.0 A)', async ({ page }) => {
  await page.goto('https://sv.siman.com/');
  await page.waitForLoadState('networkidle');
  
  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag111'])
    .analyze();
  
  const violations = accessibilityScanResults.violations.filter(
    v => v.id === 'image-alt'
  );
  
  expect(violations).toHaveLength(0);
});

test('should not have landmark-complementary-is-top-level violations (WCAG 2.1 A)', async ({ page }) => {
  await page.goto('https://sv.siman.com/');
  await page.waitForLoadState('networkidle');
  
  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags([''])
    .analyze();
  
  const violations = accessibilityScanResults.violations.filter(
    v => v.id === 'landmark-complementary-is-top-level'
  );
  
  expect(violations).toHaveLength(0);
});

test('should not have landmark-one-main violations (WCAG 2.1 A)', async ({ page }) => {
  await page.goto('https://sv.siman.com/');
  await page.waitForLoadState('networkidle');
  
  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags([''])
    .analyze();
  
  const violations = accessibilityScanResults.violations.filter(
    v => v.id === 'landmark-one-main'
  );
  
  expect(violations).toHaveLength(0);
});

test('should not have landmark-unique violations (WCAG 2.1 A)', async ({ page }) => {
  await page.goto('https://sv.siman.com/');
  await page.waitForLoadState('networkidle');
  
  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags([''])
    .analyze();
  
  const violations = accessibilityScanResults.violations.filter(
    v => v.id === 'landmark-unique'
  );
  
  expect(violations).toHaveLength(0);
});

test('should not have link-name violations (WCAG 2.0 A)', async ({ page }) => {
  await page.goto('https://sv.siman.com/');
  await page.waitForLoadState('networkidle');
  
  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag244', 'wcag412'])
    .analyze();
  
  const violations = accessibilityScanResults.violations.filter(
    v => v.id === 'link-name'
  );
  
  expect(violations).toHaveLength(0);
});

test('should not have region violations (WCAG 2.1 A)', async ({ page }) => {
  await page.goto('https://sv.siman.com/');
  await page.waitForLoadState('networkidle');
  
  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags([''])
    .analyze();
  
  const violations = accessibilityScanResults.violations.filter(
    v => v.id === 'region'
  );
  
  expect(violations).toHaveLength(0);
});
```

---

*Report generated on 11/6/2025, 9:41:52 PM*
