import { Page } from '@playwright/test';

export class MembersPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('/lk');
  }
}
