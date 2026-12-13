// Copyright 2026 The Oppia Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//      http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS-IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

/**
 * @fileoverview Regression tests for the navbar language dropdown.
 */

import {expect, test} from '@playwright/test';
import {UserFactory} from '../../utilities/common/user-factory';
import {LoggedOutUser} from '../../utilities/user/logged-out-user';

test.describe('Navbar language dropdown', function () {
  let user: LoggedOutUser;

  test.beforeAll(async function ({browser}) {
    user = await UserFactory.createLoggedOutUser(browser);
  });

  test('should respect the closed state on touch devices and allow language selection', async function () {
    const toggle = user.page.locator('.e2e-test-language-dropdown');
    const menu = user.page.locator('.language-dropdown');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toBeHidden();

    await toggle.hover();
    if (user.isViewportAtMobileWidth()) {
      await expect(menu).toBeHidden();
      await toggle.tap();
    } else {
      await expect(menu).toBeVisible();
      await toggle.click();
    }

    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(menu).toBeVisible();
    await toggle.click();
    await user.page.mouse.move(0, 0);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toBeHidden();

    await toggle.click();
    await menu.locator('.e2e-test-i18n-language-es a').click();
    await expect(toggle).toContainText(/es|Español/);
  });

  test.afterAll(async function () {
    await UserFactory.closeAllBrowsers();
  });
});
