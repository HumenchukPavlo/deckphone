import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Volume } from '../../../volume';

type TileAction = 'down' | 'mute' | 'up';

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
	readonly tiles: (Tile | null)[] = [
		...Array(14).fill(null),
		{ icon: "ti ti-volume", action: 'up' },
		{ icon: "ti ti-volume-2", action: 'down' },
		{ icon: "ti ti-volume-3", action: 'mute' },
	]

	status = signal('');

	press(tile: Tile) {
		switch (tile.action) {
			case 'down': this.down(); break;
			case 'mute': this.mute(); break;
			case 'up': this.up(); break;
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
}
