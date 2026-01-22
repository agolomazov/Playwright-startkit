import { Locator, Page } from '@playwright/test';
import * as allure from 'allure-js-commons';

type CreateNewsForm = {
  fullText: string;
  shortText: string;
  title: string;
};

export class NewsPage {
  protected readonly createFormFullTextLocator: Locator;
  protected readonly createFormShortTextLocator: Locator;
  protected readonly createFormTitleNewsLocator: Locator;
  protected readonly createLinkLocator: Locator;

  constructor(private page: Page) {
    this.createLinkLocator = page.getByRole('link', { name: 'Создать' });

    this.createFormTitleNewsLocator = this.page.getByTestId(
      'form-portal-news__title_input'
    );
    this.createFormShortTextLocator = this.page.getByTestId(
      'form-portal-news__preview_textarea'
    );
    this.createFormFullTextLocator = this.page.getByRole('textbox').nth(3);
  }

  async clickToCreateNewsLink() {
    await allure.step('Кликаем по ссылке Создать', async () => {
      await this.createLinkLocator.click();

      await this.page.waitForURL('/lk/portal/news/create');
    });
  }

  async fillCreateForm({ fullText, shortText, title }: CreateNewsForm) {
    await allure.step(
      'Заполняем форму создания Новости',
      async (stepContext) => {
        await stepContext.parameter('Заголовок', title);
        await stepContext.parameter('Короткий текст', shortText);
        await stepContext.parameter('Полный текст', fullText);

        await this.createFormTitleNewsLocator.fill(title);
        await this.createFormShortTextLocator.fill(shortText);
        await this.createFormFullTextLocator.fill(fullText);
      }
    );
  }

  async open() {
    await allure.step('Открываем страницу Новости', async () => {
      await this.page.goto('/lk/portal/news');
    });
  }
}
