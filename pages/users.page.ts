import { Locator, Page } from '@playwright/test';
import * as allure from 'allure-js-commons';

export class UsersPage {
  protected readonly firstLinkLocator: Locator;
  protected readonly userTabAuthorityLocator: Locator;
  protected readonly userTabGroupLocator: Locator;
  protected readonly userTabResourcesLocator: Locator;
  protected readonly userTabRoleLocator: Locator;

  constructor(private page: Page) {
    this.firstLinkLocator = this.page.getByRole('link', {
      name: 'Development001 TestUserLK',
    });
    this.userTabResourcesLocator = this.page
      .getByRole('main')
      .getByRole('link', { name: 'Ресурсы' });

    this.userTabAuthorityLocator = this.page
      .getByRole('main')
      .getByRole('link', { name: 'Полномочия' });

    this.userTabRoleLocator = this.page
      .getByRole('main')
      .getByRole('link', { name: 'Роли' });

    this.userTabGroupLocator = this.page
      .getByRole('main')
      .getByRole('link', { name: 'Группы' });
  }

  async broadcastByTabs() {
    await allure.step('Переходим в таб Полномочия', async () => {
      await this.userTabAuthorityLocator.click();
    });

    await allure.step('Переходим в таб Группы', async () => {
      await this.userTabGroupLocator.click();
    });

    await allure.step('Переходим в таб Роли', async () => {
      await this.userTabRoleLocator.click();
    });

    await allure.step('Переходим в таб Ресурсы', async () => {
      await this.userTabResourcesLocator.click();
    });
  }

  async open() {
    await allure.step('Открываем страницу Список пользователей', async () => {
      await this.page.goto('/lk/administration/users');
    });
  }

  async pickFirstUser() {
    await allure.step(
      'Переходим по ссылке профиля первого пользователя1',
      async () => {
        await this.firstLinkLocator.click();
      }
    );
  }
}
