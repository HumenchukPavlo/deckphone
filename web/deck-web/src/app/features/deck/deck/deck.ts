import { Component, inject, Signal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Volume } from '../../../api/volume';
import { Discord } from '../../../api/discord';
import { Pip } from '../../../api/pip';
import { Pin } from '../../../api/pin';
import { ScalingApp } from '../../../api/scaling-app';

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
	private readonly pip = inject(Pip);
	private readonly pin = inject(Pin);
	private readonly ls = inject(ScalingApp);

	protected readonly tiles: (Tile | null)[] = [
		...Array(9).fill(null),
		{ icon: 'ti-hexagon-letter-s', press: () => this.ls.toggle(), isOn: this.ls.state },
		{ icon: 'ti-pin', press: () => this.pin.toggle(), isOn: this.pin.on },
		{ icon: 'ti-picture-in-picture', press: () => this.pip.toggle(), isOn: this.pip.on },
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
