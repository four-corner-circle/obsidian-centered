/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 *
 * Copyright (c) 2026 Four-Corner Circle
 * SPDX-License-Identifier: MPL-2.0
 */

import { Plugin } from 'obsidian';
import { RecommendedTab } from './recommended';

/** Centered for Obsidian: a page in the settings with the plugins that go well with it. */
export default class CenteredPlugin extends Plugin {
	onload() {
		this.addSettingTab(new RecommendedTab(this.app, this));
	}
}
