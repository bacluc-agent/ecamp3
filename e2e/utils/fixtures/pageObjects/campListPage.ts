import { expect, Locator, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'
import { CreateCampDialogStep1 } from '@/utils/fixtures/pageObjects/createCamp/createCampDialogStep1'

export type CampListPageFixtureType = {
  campListPage: CampListPage
}

// noinspection JSUnusedGlobalSymbols
export const campListPageFixture = {
  campListPage: async (
    { page }: { page: Page },
    use: (a: CampListPageFixtureType['campListPage']) => Promise<void>
  ) => {
    await use(new CampListPage(page))
  },
}

export class CampListPage {
  constructor(
    private readonly _page: Page,
    private readonly _createCampButton = _page.getByTestId('create-camp-button'),
    private readonly _campListHeading = _page.getByRole('heading', {
      name: 'Meine Lager',
    }),
    private readonly _skeletonLoaders = _page.locator('.v-skeleton-loader')
  ) {}

  @boxedStep
  async goto() {
    await this._page.goto('/camps')
    return this.loaded()
  }

  @boxedStep
  async loaded() {
    await this._page.waitForURL('/camps', { timeout: 15000 })
    await expect(this._createCampButton).toBeVisible()
    await expect(this._campListHeading).toBeVisible()
    await expect(this._skeletonLoaders).toHaveCount(0, { timeout: 10_000 })
    return this
  }

  @boxedStep
  async openCreateCampDialog() {
    await this._createCampButton.click()
    const createCampDialogStep1 = new CreateCampDialogStep1(this._page)
    await createCampDialogStep1.loaded()
    return createCampDialogStep1
  }

  @boxedStep
  async expectCampNotListed(campTitle: string) {
    await expect(this._page.getByText(campTitle)).toBeHidden()
    return this
  }

  get campListHeading(): Locator {
    return this._campListHeading
  }

  loggedInUserButton(displayName: string): Locator {
    return this._page.getByRole('button').filter({ hasText: displayName })
  }

  campTitle(campTitle: string): Locator {
    return this._page.getByText(campTitle, { exact: true })
  }
}
