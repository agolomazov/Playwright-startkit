import * as allure from 'allure-js-commons';

import { expect, test } from '../fixture/pom/test-options';

test(
  'Открываем страницу Список пользователей',
  { tag: ['@regression', '@smoke'] },
  async ({ page, usersPage }) => {
    await allure.displayName('Открытие страницы Список пользователей');
    await allure.owner('Anton Golomazov');
    await allure.tags('Web interface', 'Administration Users');
    await allure.severity(allure.Severity.BLOCKER);
    await allure.epic('Web UI');
    await allure.feature('Основные характеристики');
    await allure.story('Администрирование / Пользователи');
    await allure.parentSuite('Тесты веб-интерфейсов');
    await allure.suite('Тесты на основный фичи');
    await allure.subSuite('Тесты на функционал Список пользователей');

    await usersPage.open();
    await expect(
      page.getByRole('heading', { name: 'Список пользователей' })
    ).toBeVisible();
  }
);

test(
  'Переходим в профиль пользователя',
  { tag: ['@regression', '@smoke'] },
  async ({ page, usersPage }) => {
    await allure.displayName('Переход в профиль пользователя');
    await allure.owner('Anton Golomazov');
    await allure.tags('Web interface', 'Administration Users');
    await allure.severity(allure.Severity.BLOCKER);
    await allure.epic('Web UI');
    await allure.feature('Основные характеристики');
    await allure.story('Администрирование / Пользователи');
    await allure.parentSuite('Тесты веб-интерфейсов');
    await allure.suite('Тесты на основный фичи');
    await allure.subSuite('Переход по вкладкам профиля пользователя');

    await usersPage.open();
    await usersPage.pickFirstUser();

    await usersPage.broadcastByTabs();

    expect(page.url()).toMatch(/resources/);
  }
);
