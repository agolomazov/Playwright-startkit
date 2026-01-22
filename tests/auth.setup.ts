import * as allure from 'allure-js-commons';

import { test as setup } from '../fixture/pom/test-options';

const authFile = '.auth/user-session.json';

setup('Авторизация пользователя', async ({ loginPage }) => {
  await allure.description(`
    ### Цель теста
    Проверить вход пользователя с корректными данными.

    ### Шаги
    1. Открыть страницу входа.
    2. Ввести логин и пароль.
    3. Нажать «Войти».

    ### Ожидаемый результат
    Пользователь попадает в личный кабине
  `);

  await allure.displayName('Авторизация пользователя');
  await allure.owner('Anton Golomazov');
  await allure.tags('Web interface', 'Authentication');
  await allure.severity('blocker');
  await allure.issue('123', 'Jira');
  await allure.tms('https://tms.ft-plat.ru/cases/auth', 'TMS');

  await loginPage.open();

  await loginPage.fillForm(process.env.USER_NAME!, process.env.PASSWORD!);
  await loginPage.submitForm(authFile);
});
