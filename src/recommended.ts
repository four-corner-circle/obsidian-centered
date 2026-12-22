/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 *
 * Copyright (c) 2026 Four-Corner Circle
 * SPDX-License-Identifier: MPL-2.0
 */

import { App, PluginSettingTab, Setting, SettingDefinitionItem } from 'obsidian';
import recommended from '../recommended.json';

/**
 * Where Obsidian keeps what it knows of its plugins. This is not in its
 * published API, so it may not be there one day: then nothing is said
 * about which plugins are here, and the list is shown all the same.
 */
interface KnowsPlugins {
	plugins?: {
		manifests?: Record<string, unknown>;
		enabledPlugins?: Set<string>;
	};
}

/** Whether a plugin is in this vault, in Obsidian's own word for it, or nothing where it is not or cannot be told. */
function standing(app: App, id: string): string {
	const { manifests, enabledPlugins } =
		(app as App & KnowsPlugins).plugins ?? {};
	if (!manifests || !enabledPlugins || !(id in manifests)) return '';
	return enabledPlugins.has(id) ? 'Installed' : 'Turned off';
}

/** The page in the settings: each plugin we recommend, whether it is here, and a way to it. */
export class RecommendedTab extends PluginSettingTab {
	getSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{
				name: 'Plugins we recommend',
				desc: 'None of them is required, and you may know a better one.',
			},
			...recommended.map((plugin) => ({
				name: plugin.name,
				desc: plugin.for,
				// Looked at each time the page is opened: the list itself is only read once.
				render: (setting: Setting) => {
					const here = standing(this.app, plugin.id);
					if (here) setting.nameEl.createSpan({ cls: 'flair', text: here });
					setting.addButton((button) =>
						button.setButtonText('Open its page').onClick(() => {
							window.open(`obsidian://show-plugin?id=${plugin.id}`);
						}),
					);
				},
			})),
		];
	}
}
