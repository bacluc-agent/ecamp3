import { test as base } from '@playwright/test'
import { runIdFixture, RunIdFixtureType } from '@/utils/fixtures/runId'
import {
  loginPageFixture,
  LoginPageFixtureType,
} from '@/utils/fixtures/pageObjects/loginPage'
import {
  registerDonePageFixture,
  RegisterDonePageFixtureType,
} from '@/utils/fixtures/pageObjects/registerDonePage'
import {
  camplistPageFixture,
  CampListPageFixtureType,
} from '@/utils/fixtures/pageObjects/campListPage'
import { campFixture, CampFixtureType } from '@/utils/fixtures/domainObjects/camp'
import {
  clipboardStubFixture,
  ClipboardStubFixtureType,
} from '@/utils/fixtures/clipboardStub'

const fixtureObject = {
  ...runIdFixture,
  ...loginPageFixture,
  ...registerDonePageFixture,
  ...camplistPageFixture,
  ...campFixture,
  ...clipboardStubFixture,
}

export const test = base.extend<
  LoginPageFixtureType &
    RegisterDonePageFixtureType &
    CampListPageFixtureType &
    RunIdFixtureType &
    CampFixtureType &
    ClipboardStubFixtureType
>(fixtureObject)
