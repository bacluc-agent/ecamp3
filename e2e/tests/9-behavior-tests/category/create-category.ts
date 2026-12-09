import { test } from '@/utils/etest'
import { Camp } from '@/utils/fixtures/domainObjects/camp'

test.describe('category on new camp', () => {
  let camp: Camp

  test.beforeEach(async ({ createCamp }) => {
    camp = await createCamp('Keine Vorlage')
  })

  test.afterEach(async () => {
    await camp?.delete()
  })

  test('creates a new category on the camp', async ({ runId, page }) => {
    const categoryName = `Test Category ${runId}`

    const campActivitySettings = camp.campActivitySettings
    const campCategories = await campActivitySettings.goto()
    const createCategoryDialog = await campCategories.openCreateCategoryDialog()
    await createCategoryDialog.fillCategoryForm('TC', categoryName)
    await createCategoryDialog.createCategory()

    await campActivitySettings.expectCategoryVisible(categoryName)

    await campActivitySettings.goto()
    await campActivitySettings.expectCategoryVisible(categoryName)

    await page.reload()
    await campActivitySettings.loaded()
    await campActivitySettings.expectCategoryVisible(categoryName)
  })
})
