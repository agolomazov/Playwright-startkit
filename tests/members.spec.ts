import * as allure from 'allure-js-commons';

import { expect, test } from '../fixture/pom/test-options';

test(
  'Открываем страницу списка участников',
  { tag: ['@regression'] },
  async ({ membersPage, page }) => {
    await allure.displayName('Открытие страницы списка участников');
    await allure.owner('Anton Golomazov');
    await allure.tags('Web interface', 'Authentication');
    await allure.severity(allure.Severity.BLOCKER);
    await allure.epic('Web UI');
    await allure.feature('Основные характеристики');
    await allure.story('Авторизация');
    await allure.parentSuite('Тесты веб-интерфейсов');
    await allure.suite('Тесты на основный фичи');
    await allure.subSuite('Тесты авторизации');

    await allure.step('Открываем страницу Список участника', async () => {
      await membersPage.open();
    });

    await allure.step('Проверка наличия заголовка Участники', async () => {
      await expect(
        page.getByRole('heading', { name: 'Список участников' })
      ).toBeVisible();
    });
  }
);
