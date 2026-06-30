const { expect } = require('@playwright/test');

class DashboardPage {
    constructor(page) {
        this.page = page;

        
        this.financialYear = page.locator('(//a[@id="financial-flag"])[2]');
        this.year2025_26 = page.locator('//a[@id="81"]');
        this.year2026_27 = page.locator('//a[@id="121"]');

        
        this.profileMenu = page.locator('li.dropdown-user > a');
        this.logoutButton = page.getByRole('link', { name: /Logout/i });
    }

    async verifyDashboardLoaded() {

        await this.page.waitForLoadState('domcontentloaded');

        
        try {
            await this.page.waitForLoadState('networkidle', {
                timeout: 10000
            });
        } catch (e) {
            
        }

        await expect(this.financialYear).toBeVisible({
            timeout: 30000
        });
    }

    async selectFinancialYear2025_26() {

        await this.verifyDashboardLoaded();

        await this.financialYear.click();

        await expect(this.year2025_26).toBeVisible({
            timeout: 10000
        });

        await this.year2025_26.click();

        await this.page.waitForLoadState('domcontentloaded');
    }

    async selectFinancialYear2026_27() {

        await this.verifyDashboardLoaded();

        await this.financialYear.click();

        await expect(this.year2026_27).toBeVisible({
            timeout: 10000
        });

        await this.year2026_27.click();

        await this.page.waitForLoadState('domcontentloaded');
    }

    async logout() {

        await this.profileMenu.click();

        await this.logoutButton.waitFor({
            state: 'visible',
            timeout: 30000
        });

        await this.logoutButton.click();

        await expect(this.page).toHaveURL(/login/);
    }

    async verifyLoggedOut() {
        await expect(this.page).toHaveURL(/login/);
    }
}

module.exports = { DashboardPage };