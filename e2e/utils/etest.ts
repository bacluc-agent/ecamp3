import { test as base } from '@playwright/test'
import { runIdFixture, RunIdFixtureType } from '@/utils/fixtures/runId'
import {
  loginPageFixture,
  LoginPageFixtureType,
} from '@/utils/fixtures/pageObjects/loginPage'
import {
  camplistPageFixture,
  CampListPageFixtureType,
} from '@/utils/fixtures/pageObjects/campListPage'
import {
  campUpperNavigationFixture,
  CampUpperNavigationFixtureType,
} from '@/utils/fixtures/pageObjects/camp/campUpperNavigation'
import { campFixture, CampFixtureType } from '@/utils/fixtures/domainObjects/camp'
import {
  clipboardStubFixture,
  ClipboardStubFixtureType,
} from '@/utils/fixtures/clipboardStub'

const fixtureObject = {
  ...runIdFixture,
  ...loginPageFixture,
  ...camplistPageFixture,
  ...campUpperNavigationFixture,
  ...campFixture,
  ...clipboardStubFixture,
}

export const test = base.extend<
  LoginPageFixtureType &
    CampListPageFixtureType &
    CampUpperNavigationFixtureType &
    RunIdFixtureType &
    CampFixtureType &
    ClipboardStubFixtureType
>(fixtureObject)
