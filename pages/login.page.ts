import { Locator, Page } from '@playwright/test';
import * as allure from 'allure-js-commons';

import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  private readonly passwordInputLocator: Locator;
  private readonly submitButtonLocator: Locator;
  private readonly userNameInputLocator: Locator;

  constructor(protected page: Page) {
    super(page);

    this.userNameInputLocator = page.getByRole('textbox', {
      name: 'Username *',
    });
    this.passwordInputLocator = page.getByRole('textbox', {
      name: 'Password *',
    });
    this.submitButtonLocator = page.getByRole('button', { name: 'Войти' });
  }

  async fillForm(userName: string, password: string) {
    await allure.step('Заполняем форму авторизации', async () => {
      await allure.parameter('userName', userName);
      await allure.parameter('password', '*********', {
        excluded: true,
        mode: 'masked',
      });

      await this.userNameInputLocator.fill(userName);
      await this.passwordInputLocator.fill(password);
    });
  }

  async open() {
    await allure.step('Открываем страницу авторизации', async () => {
      await this.page.goto('/lk/login');
    });
  }

  async submitForm(saveStateFile: string) {
    await allure.step('Отправляем форму авторизации', async () => {
      await this.submitButtonLocator.click();

      await this.page.waitForURL('/lk/');
      await this.page.context().storageState({ path: saveStateFile });
    });
  }
}
