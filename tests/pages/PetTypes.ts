import { Locator, Page, expect } from "@playwright/test";

export class PetTypesPage {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    public get heading(): Locator {
        return this.page.getByRole('heading', { name: 'Pet Types' });
    }

    public get editHeading(): Locator {
        return this.page.getByRole('heading', { name: 'Edit Pet Type' });
    }

    private get petTypesMenuItem(): Locator {
        return this.page.getByRole('link', { name: 'PET TYPES' });
    }

    private get nameInputs(): Locator {
        return this.page.locator('[name="pettype_name"]');
    }

    private get editNameInput(): Locator {
        return this.page.getByRole('textbox');
    }

    private get updateButton(): Locator {
        return this.page.getByRole('button', { name: 'Update' });
    }

    private async getRowByPetName(name: string): Promise<Locator> {
        await expect(this.nameInputs.first()).toBeVisible();

        for (const input of await this.nameInputs.all()) {
            if ((await input.inputValue()) === name) {
                return input.locator('xpath=ancestor::tr');
            }
        }
        throw new Error(`Pet type "${name}" not found`);
    }

    async clickEditForPet(name: string) {
        const row = await this.getRowByPetName(name);
        const responsePromise = this.page.waitForResponse('**/api/pettypes/*');
        await row.getByRole('button', { name: 'Edit' }).click();
        await responsePromise;
    }

    async renameCurrentPetType(newName: string) {
        await this.editNameInput.fill(newName);
        await this.updateButton.click();
    }

    async expectFirstPetName(name: string) {
        await expect(this.nameInputs.first()).toHaveValue(name);
    }

    async selectPetTypesMenuItem() {
        await this.petTypesMenuItem.click();
    }
}
