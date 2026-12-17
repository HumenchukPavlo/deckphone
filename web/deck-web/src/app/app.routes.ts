import { Routes } from '@angular/router';
import { Deck } from './features/deck/deck/deck';
import { SettingsShell } from './features/settings/settings-shell/settings-shell';

export const routes: Routes = [{
	path: '',
    component: Deck,
},
{
	path: 'settings',
	component: SettingsShell
}
];
