import { Component, inject, signal } from '@angular/core';
import { Volume } from '../../../volume';

@Component({
  imports: [],
  selector: 'app-deck',
  styleUrl: './deck.css',
  templateUrl: './deck.html',
})
export class Deck {
	protected readonly title = signal('deck-web');
  private readonly volume = inject(Volume);
  status = signal('');

  up() {
    this.volume.up().subscribe({
      next: () => this.status.set('ok'),
      error: () => this.status.set('error'),
    });
  }
  mute(){
	this.volume.mute().subscribe({
		next: () => this.status.set('ok'),
		error: () => this.status.set('error'),
	})
  }
  down(){
	this.volume.down().subscribe({
		next: () => this.status.set('ok'),
		error: () => this.status.set('error'),
	})
  }
}
