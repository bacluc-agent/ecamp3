import { expect } from '@playwright/test'
import { test } from '@/utils/etest'
import { skilagerCampId } from '@/utils/constants'
import { CampProgram } from '@/utils/fixtures/pageObjects/camp/program'

test('renders program page', async ({ page, loginPage }) => {
  await loginPage.open()
  await loginPage.loginToCampList()

  const program = new CampProgram(page, skilagerCampId, 'Skilager')
  await program.gotoDefault()

  await expect(program.content).toHaveScreenshot()
})
