import {test,expect} from '@playwright/test';
import { PetTypesPage } from './pages/PetTypes';


test.beforeEach( async({page}) => {
  await page.goto('/')
})

test('Update pet type name and change it back', async ({page}) => {

    const petTypesPage = new PetTypesPage(page);
    await petTypesPage.selectPetTypesMenuItem();
    await expect(petTypesPage.heading).toBeVisible();

    await petTypesPage.clickEditForPet('cat');
    await expect(petTypesPage.editHeading).toBeVisible();
    await petTypesPage.renameCurrentPetType('rabbit');
    await petTypesPage.expectFirstPetName('rabbit');

    await petTypesPage.clickEditForPet('rabbit');
    await expect(petTypesPage.editHeading).toBeVisible();
    await petTypesPage.renameCurrentPetType('cat');
    await petTypesPage.expectFirstPetName('cat');
});


