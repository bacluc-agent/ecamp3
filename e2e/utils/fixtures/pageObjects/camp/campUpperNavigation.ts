import { expect, Locator, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'

export type CampUpperNavigationFixtureType = {
  campUpperNavigation: CampUpperNavigation
}

export const campUpperNavigationFixture = {
  campUpperNavigation: async (
    { page }: { page: Page },
    use: (campUpperNavigation: CampUpperNavigation) => Promise<void>
  ) => {
    await use(new CampUpperNavigation(page))
  },
}

export class CampUpperNavigation {
  constructor(
    private readonly _page: Page,
    private readonly _locator = _page.locator('header.v-app-bar')
  ) {}

  @boxedStep
  async loaded() {
    await expect(this._locator).toBeVisible()
    return this
  }

  get locator(): Locator {
    return this._locator
  }
}
