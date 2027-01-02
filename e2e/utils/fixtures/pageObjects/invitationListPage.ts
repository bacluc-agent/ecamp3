import { expect, Locator, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'

export class InvitationListPage {
  constructor(
    private readonly _page: Page,
    private readonly _content = _page.locator('.ec-content-card__content'),
    private readonly _skeletonLoaders = _content.locator('.v-skeleton-loader')
  ) {}

  @boxedStep
  async loaded() {
    await this._page.waitForURL('/invitations')
    await expect(this._content).toBeVisible()
    await expect(this._skeletonLoaders).toHaveCount(0)
    return this
  }

  get content(): Locator {
    return this._content
  }
}
