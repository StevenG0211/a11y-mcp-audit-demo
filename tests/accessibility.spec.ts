import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility Tests - sv.siman.com', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://sv.siman.com/');
        await page.waitForLoadState('networkidle');
        // Wait for dynamic content to load
        await page.waitForTimeout(3000);
    });

    test('should not have image-alt violations (WCAG 2.0 A)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag244', 'wcag412'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'image-alt'
        );

        if (violations.length > 0) {
            console.log('Image-alt violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
                v.nodes.forEach((node, idx) => {
                    console.log(`  ${idx + 1}. ${node.target[0] || 'N/A'}`);
                });
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should not have aria-command-name violations (WCAG 2.0 A)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag412'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'aria-command-name'
        );

        if (violations.length > 0) {
            console.log('aria-command-name violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
                v.nodes.forEach((node, idx) => {
                    console.log(`  ${idx + 1}. ${node.target[0] || 'N/A'}`);
                });
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should not have aria-hidden-focus violations (WCAG 2.0 A)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag412'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'aria-hidden-focus'
        );

        if (violations.length > 0) {
            console.log('aria-hidden-focus violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
                v.nodes.slice(0, 5).forEach((node, idx) => {
                    console.log(`  ${idx + 1}. ${node.target[0] || 'N/A'}`);
                });
                if (v.nodes.length > 5) {
                    console.log(`  ... and ${v.nodes.length - 5} more`);
                }
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should not have document-title violations (WCAG 2.0 A)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag242'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'document-title'
        );

        if (violations.length > 0) {
            console.log('document-title violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should not have html-has-lang violations (WCAG 2.0 A)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag311'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'html-has-lang'
        );

        if (violations.length > 0) {
            console.log('html-has-lang violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should not have link-name violations (WCAG 2.0 A)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag244', 'wcag412'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'link-name'
        );

        if (violations.length > 0) {
            console.log('link-name violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
                v.nodes.slice(0, 5).forEach((node, idx) => {
                    console.log(`  ${idx + 1}. ${node.target[0] || 'N/A'}`);
                });
                if (v.nodes.length > 5) {
                    console.log(`  ... and ${v.nodes.length - 5} more`);
                }
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should not have list violations (WCAG 2.0 A)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'cat.structure'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'list'
        );

        if (violations.length > 0) {
            console.log('list violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
                v.nodes.slice(0, 5).forEach((node, idx) => {
                    console.log(`  ${idx + 1}. ${node.target[0] || 'N/A'}`);
                });
                if (v.nodes.length > 5) {
                    console.log(`  ... and ${v.nodes.length - 5} more`);
                }
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should not have listitem violations (WCAG 2.0 A)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'cat.structure'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'listitem'
        );

        if (violations.length > 0) {
            console.log('listitem violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
                v.nodes.slice(0, 5).forEach((node, idx) => {
                    console.log(`  ${idx + 1}. ${node.target[0] || 'N/A'}`);
                });
                if (v.nodes.length > 5) {
                    console.log(`  ... and ${v.nodes.length - 5} more`);
                }
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should not have page-has-heading-one violations (WCAG 2.0 A)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'cat.structure'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'page-has-heading-one'
        );

        if (violations.length > 0) {
            console.log('page-has-heading-one violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should not have region violations (WCAG 2.0 A)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'cat.structure'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'region'
        );

        if (violations.length > 0) {
            console.log('region violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
                v.nodes.slice(0, 5).forEach((node, idx) => {
                    console.log(`  ${idx + 1}. ${node.target[0] || 'N/A'}`);
                });
                if (v.nodes.length > 5) {
                    console.log(`  ... and ${v.nodes.length - 5} more`);
                }
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should not have color-contrast-enhanced violations (WCAG 2.1 AA)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag21aa', 'cat.color'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'color-contrast-enhanced'
        );

        if (violations.length > 0) {
            console.log('color-contrast-enhanced violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
                v.nodes.slice(0, 5).forEach((node, idx) => {
                    console.log(`  ${idx + 1}. ${node.target[0] || 'N/A'}`);
                });
                if (v.nodes.length > 5) {
                    console.log(`  ... and ${v.nodes.length - 5} more`);
                }
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should not have heading-order violations (WCAG 2.0 A)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'cat.structure'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'heading-order'
        );

        if (violations.length > 0) {
            console.log('heading-order violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
                v.nodes.forEach((node, idx) => {
                    console.log(`  ${idx + 1}. ${node.target[0] || 'N/A'}`);
                });
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should not have landmark-complementary-is-top-level violations (WCAG 2.0 A)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'cat.structure'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'landmark-complementary-is-top-level'
        );

        if (violations.length > 0) {
            console.log('landmark-complementary-is-top-level violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
                v.nodes.forEach((node, idx) => {
                    console.log(`  ${idx + 1}. ${node.target[0] || 'N/A'}`);
                });
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should not have landmark-one-main violations (WCAG 2.0 A)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'cat.structure'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'landmark-one-main'
        );

        if (violations.length > 0) {
            console.log('landmark-one-main violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
                v.nodes.forEach((node, idx) => {
                    console.log(`  ${idx + 1}. ${node.target[0] || 'N/A'}`);
                });
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should not have landmark-unique violations (WCAG 2.0 A)', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'cat.structure'])
            .analyze();

        const violations = accessibilityScanResults.violations.filter(
            v => v.id === 'landmark-unique'
        );

        if (violations.length > 0) {
            console.log('landmark-unique violations found:');
            violations.forEach(v => {
                console.log(`- ${v.help}: ${v.nodes.length} instance(s)`);
                v.nodes.forEach((node, idx) => {
                    console.log(`  ${idx + 1}. ${node.target[0] || 'N/A'}`);
                });
            });
        }

        expect(violations).toHaveLength(0);
    });

    test('should pass all WCAG 2.0 Level A checks', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag2a'])
            .analyze();

        expect(accessibilityScanResults.violations).toHaveLength(0);
    });

    test('should pass all WCAG 2.1 Level A checks', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag21a'])
            .analyze();

        expect(accessibilityScanResults.violations).toHaveLength(0);
    });

    test('should pass all WCAG 2.2 Level A checks', async ({ page }) => {
        const accessibilityScanResults = await new AxeBuilder({ page })
            .withTags(['wcag22a'])
            .analyze();

        expect(accessibilityScanResults.violations).toHaveLength(0);
    });
});

