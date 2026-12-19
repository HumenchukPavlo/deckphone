import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Volume } from '../../../api/volume';
import { Discord } from '../../../api/discord';

type TileAction = 'down' | 'mute' | 'up' | 'ds_mute';

interface Tile {
	icon: string;
	action: TileAction;
}

@Component({
	imports: [RouterLink],
	selector: 'app-deck',
	styleUrl: './deck.css',
	templateUrl: './deck.html',
})
export class Deck {
	protected readonly title = signal('deck-web');
	private readonly volume = inject(Volume);
	private readonly discord = inject(Discord);
	readonly tiles: (Tile | null)[] = [
		...Array(13).fill(null),
		{ icon: "ti ti-microphone-off", action: 'ds_mute' },
		{ icon: "ti ti-volume-2", action: 'down' },
		{ icon: "ti ti-volume", action: 'up' },
		{ icon: "ti ti-volume-3", action: 'mute' },
	]

	status = signal('');
	isMicMuted = signal(false);

	constructor() {
		this.discord.state().subscribe(x => this.isMicMuted.set(x.muted))
	} 

	press(tile: Tile) {
		switch (tile.action) {
			case 'down': this.down(); break;
			case 'mute': this.mute(); break;
			case 'up': this.up(); break;
			case 'ds_mute': this.ds_mute(); break;
		}
	}
	up() {
		this.volume.up().subscribe({
			next: () => this.status.set('ok'),
			error: () => this.status.set('error'),
		});
	}
	mute() {
		this.volume.mute().subscribe({
			next: () => this.status.set('ok'),
			error: () => this.status.set('error'),
		})
	}
	down() {
		this.volume.down().subscribe({
			next: () => this.status.set('ok'),
			error: () => this.status.set('error'),
		})
	}

	ds_mute() {
		this.discord.mute().subscribe({
			next: x => this.isMicMuted.set(x.muted),
			error: () => this.status.set('error'),
		})
	}

	iconFor(tile: Tile) {
		if (tile.action === "ds_mute") {
			return this.isMicMuted() ? "ti ti-microphone-off" : "ti ti-microphone";
		}
		return tile.icon;
	}
	isOn(tile: Tile) {
		return tile.action === "ds_mute" && this.isMicMuted();
	}
}
