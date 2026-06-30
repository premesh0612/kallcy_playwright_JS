const { expect } = require('@playwright/test');

class CompanyPage {
    constructor(page) {
        this.page = page;

        this.companiesMenu = page.getByText('Companies');
        this.firstCompany = page.locator('//tbody/tr[1]/td[3]/a[1]');
        this.companyTextbox = page.getByRole('textbox');
        this.submitButton = page.getByText('Submit', { exact: true });
    }

    async openCompaniesList() {
        await this.companiesMenu.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async openFirstCompany() {
        await this.firstCompany.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async updateCompanyName(name) {
        await this.companyTextbox.click();
        await this.companyTextbox.fill(name);

        await this.submitButton.click();

        await this.page.waitForLoadState('domcontentloaded');
    }

    async verifyCompanyNameUpdated(name) {
        await expect(
            this.page.getByRole('gridcell', { name })
        ).toBeVisible({
            timeout: 30000
        });
    }
}

module.exports = { CompanyPage };