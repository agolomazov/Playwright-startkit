import { test as base } from '@playwright/test';

import { LoginPage } from '../../pages/login.page';
import { MembersPage } from '../../pages/members.page';
import { NewsPage } from '../../pages/news.page';
import { UsersPage } from '../../pages/users.page';

export type FrameworkFixtures = {
  loginPage: LoginPage;
  membersPage: MembersPage;
  newsPage: NewsPage;
  usersPage: UsersPage;
};

export const test = base.extend<FrameworkFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  membersPage: async ({ page }, use) => {
    await use(new MembersPage(page));
  },
  newsPage: async ({ page }, use) => {
    await use(new NewsPage(page));
  },
  usersPage: async ({ page }, use) => {
    await use(new UsersPage(page));
  },
});

export { expect } from '@playwright/test';
