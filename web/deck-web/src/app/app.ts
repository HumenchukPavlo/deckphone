import { Component, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { Volume } from './volume';

@Component({
  imports: [MatButton],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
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
