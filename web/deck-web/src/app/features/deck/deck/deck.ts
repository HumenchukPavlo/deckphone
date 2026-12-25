import { Component, inject, Signal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Volume } from '../../../api/volume';
import { Discord } from '../../../api/discord';

interface Tile {
	icon: string;
	press: () => void;
	isOn?: Signal<boolean>;
	iconOn?: string;
}

@Component({
	imports: [RouterLink],
	selector: 'app-deck',
	styleUrl: './deck.css',
	templateUrl: './deck.html',
})
export class Deck {
	private readonly volume = inject(Volume);
	private readonly discord = inject(Discord);

	protected readonly tiles: (Tile | null)[] = [
		...Array(12).fill(null),
		{ icon: "ti-phone-end", press: () => this.discord.disconnect() },
		{ icon: "ti-microphone", iconOn: "ti-microphone-off", press: () => this.discord.toggleMic(), isOn: this.discord.muted },
		{ icon: "ti-volume-2", press: () => this.volume.down() },
		{ icon: "ti-volume", press: () => this.volume.up() },
		{ icon: "ti-volume-3", press: () => this.volume.mute() },
	]

	protected iconFor(tile: Tile) {
		return tile.isOn?.() && tile.iconOn ? tile.iconOn : tile.icon;

	}
}
