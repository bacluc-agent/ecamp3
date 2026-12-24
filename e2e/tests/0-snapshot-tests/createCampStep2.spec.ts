import { expect } from '@playwright/test'
import { test } from '@/utils/etest'

test.describe('create camp step 2', () => {
  test('renders no prototype selection', async ({ openCreateCampStep2, page }) => {
    const createCampDialogStep2 = await openCreateCampStep2()
    await createCampDialogStep2.selectPrototype('Keine Vorlage')
    await createCampDialogStep2.expectSelectedPrototype('Keine Vorlage')

    await expect(page.locator('form')).toHaveScreenshot('no-prototype.png')
  })

  test('renders J+S prototype selection', async ({ openCreateCampStep2, page }) => {
    const createCampDialogStep2 = await openCreateCampStep2()
    await createCampDialogStep2.selectPrototype('J+S Lager ab 2027')
    await createCampDialogStep2.expectSelectedPrototype('J+S Lager ab 2027')

    await expect(page.locator('form')).toHaveScreenshot('js-prototype.png')
  })

  test('renders prototype copied from another camp', async ({
    clipboardStub,
    openCreateCampStep2,
    page,
  }) => {
    await clipboardStub.readFailure()
    const createCampDialogStep2 = await openCreateCampStep2()
    await createCampDialogStep2.selectPrototype(
      'Einstellungen von einem anderen Lager kopieren…'
    )
    await createCampDialogStep2.grantClipboardRead()
    await clipboardStub.expectReadSettled('rejected')
    await createCampDialogStep2.closeClipboardInfoDialog()
    await createCampDialogStep2.fillManualPrototypeUrl(
      'http://localhost:3000/camps/3c79b99ab424/GRGR/dashboard'
    )
    await createCampDialogStep2.expectCopiedPrototype()

    await expect(page.locator('form')).toHaveScreenshot('other-camp-prototype.png')
  })
})
