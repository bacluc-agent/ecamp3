import { expect, Locator, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'

export type DashboardPageFixtureType = {
  dashboardPage: DashboardPage
}

export const dashboardPageFixture = {
  dashboardPage: async (
    { page }: { page: Page },
    use: (dashboardPage: DashboardPage) => Promise<void>
  ) => {
    await use(new DashboardPage(page))
  },
}

export class DashboardPage {
  constructor(
    private readonly _page: Page,
    private readonly _content = _page.locator('.ec-content-card__content'),
    private readonly _skeletonLoaders = _content.locator('.v-skeleton-loader')
  ) {}

  @boxedStep
  async loaded() {
    await this._page.waitForURL(/\/camps\/[^/]+\/[^/]+\/dashboard$/)
    await expect(this._content).toBeVisible()
    await expect(this._skeletonLoaders).toHaveCount(0, { timeout: 10_000 })
    return this
  }

  get content(): Locator {
    return this._content
  }
}
