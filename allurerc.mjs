import { defineConfig } from 'allure';
import { qualityGateDefaultRules } from 'allure/rules';

export default defineConfig({
  name: 'FTplat - UI ЛК Оператора',
  output: './allure-report',
  historyPath: './history.jsonl',
  appendHistory: true,
  qualityGate: {
    rules: [
      {
        maxFailures: 5,
        fastFail: true,
      },
    ],
    use: [...qualityGateDefaultRules],
  },
  plugins: {
    // allure2: {
    //   options: {
    //     reportName: 'Список запущенных тестов',
    //     singleFile: false,
    //     reportLanguage: 'ru',
    //     publish: true,
    //     open: false,
    //     layout: [
    //       {
    //         type: 'pie',
    //         title: 'Распределение статуса тестирования',
    //       },
    //       {
    //         type: 'trend',
    //         dataType: 'status',
    //         title: 'Статус с течением времени',
    //       },
    //       {
    //         type: 'bar',
    //         dataType: 'statusBySeverity',
    //         title: 'Результаты по степени тяжести',
    //       },
    //     ],
    //   },
    // },
    log: {
      options: {
        groupBy: 'none',
        filter: ({ status }) => status === 'failed' || status === 'broken',
      },
    },
    dashboard: {
      options: {
        singleFile: false,
        reportName: 'FTPlat - Графики прохождения тестов',
        reportLanguage: 'ru',
        publish: true,
        theme: 'dark',
      },
    },
    awesome: {
      options: {
        singleFile: false,
        reportLanguage: 'ru',
        reportName: 'FTPlat - UI Тесты ЛК Оператора',
        groupBy: ['module', 'parentSuite', 'suite', 'subSuite'],
        timeline: {
          minDuration: 0,
        },
        publish: true,
      },
    },
  },
  variables: {
    'App Version': '2.5.1',
    'Test Suite': 'Regression v1.2',
    'Launch Date': new Date().toLocaleDateString(),
    'Build Number': '#1234',
    Environment: 'Staging',
  },
});
