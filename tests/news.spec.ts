import * as allure from 'allure-js-commons';

import { expect, test } from '../fixture/pom/test-options';

test(
  'Проверка работоспособности менеджера Новостей',
  { tag: ['@smoke', '@regression'] },
  async ({ newsPage, page }) => {
    await allure.displayName('Открытие страницы Новости');
    await allure.owner('Anton Golomazov');
    await allure.tags('Web interface', 'News');
    await allure.severity(allure.Severity.CRITICAL);
    await allure.epic('Web UI');
    await allure.feature('Основные характеристики');
    await allure.story('Новости');
    await allure.parentSuite('Тесты веб-интерфейсов');
    await allure.suite('Тесты на основный фичи');
    await allure.subSuite('Тесты на функционал Новостей');

    await newsPage.open();
    await expect(page.getByRole('heading', { name: 'Новости' })).toBeVisible();
  }
);

test(
  'Создание новости',
  {
    tag: ['@smoke', '@regression'],
  },
  async ({ newsPage, page }) => {
    await allure.displayName('Создание новости');
    await allure.owner('Anton Golomazov');
    await allure.tags('Web interface', 'News');
    await allure.severity(allure.Severity.CRITICAL);
    await allure.epic('Web UI');
    await allure.feature('Основные характеристики');
    await allure.story('Новости');
    await allure.parentSuite('Тесты веб-интерфейсов');
    await allure.suite('Тесты на основный фичи');
    await allure.subSuite('Тесты на функционал Новостей');

    await newsPage.open();
    await newsPage.clickToCreateNewsLink();
    await newsPage.fillCreateForm({
      fullText: 'Текст примера полной новости',
      shortText: 'Текст пример тестовой новости',
      title: 'Тестовая новости',
    });

    await expect(
      page.getByRole('heading', { name: 'Создание новости' })
    ).toBeVisible();
  }
);
