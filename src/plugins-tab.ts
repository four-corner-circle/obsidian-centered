/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 *
 * Copyright (c) 2026 Four-Corner Circle
 * SPDX-License-Identifier: MPL-2.0
 */

import { App, PluginSettingTab, Setting, SettingDefinitionItem } from 'obsidian';
import plugins from '../plugins.json';

/** One plugin on the list. */
interface Listed {
	id: string;
	name: string;
	/** What it is for, and anything to know before using it. */
	for: string;
	/** What to set in its own settings, in the words it uses there. */
	set?: string[];
}

const { required, recommended }: Record<
	'required' | 'recommended',
	Listed[]
> = plugins;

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

/** Whether a plugin is in this vault, in a word or two, or nothing where it cannot be told. */
function standing(app: App, id: string): string {
	const { manifests, enabledPlugins } =
		(app as App & KnowsPlugins).plugins ?? {};
	if (!manifests || !enabledPlugins) return '';
	if (!(id in manifests)) return 'Not installed';
	return enabledPlugins.has(id) ? 'Installed' : 'Turned off';
}

/** The page in the settings: each plugin, whether it is here, what to set in it, and a way to it. */
export class PluginsTab extends PluginSettingTab {
	getSettingDefinitions(): SettingDefinitionItem[] {
		const lines = (listed: Listed[]) =>
			listed.map((plugin) => this.line(plugin));
		// A page with one section has no headings, as Obsidian advises.
		if (!required.length)
			return [
				{
					name: 'Plugins we recommend',
					desc: recommended.length
						? 'None of these is required, and you may know a better one.'
						: 'There are none on the list yet.',
				},
				...lines(recommended),
			];
		return [
			{ type: 'group', heading: 'Required', items: lines(required) },
			{
				type: 'group',
				heading: 'Recommended',
				items: lines(recommended),
				visible: recommended.length > 0,
			},
		];
	}

	private line(plugin: Listed) {
		return {
			name: plugin.name,
			desc: plugin.for,
			// Looked at each time the page is opened: the list itself is only read once.
			render: (setting: Setting) => {
				const here = standing(this.app, plugin.id);
				if (here) setting.nameEl.createSpan({ cls: 'flair', text: here });
				if (plugin.set) {
					setting.descEl.createDiv({ text: 'In its settings:' });
					const list = setting.descEl.createEl('ul');
					for (const text of plugin.set) list.createEl('li', { text });
				}
				setting.addButton((button) =>
					button.setButtonText('Open its page').onClick(() => {
						window.open(`obsidian://show-plugin?id=${plugin.id}`);
					}),
				);
			},
		};
	}
}
