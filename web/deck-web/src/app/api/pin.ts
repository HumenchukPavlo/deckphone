import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';

@Service()
export class Pin {
	private readonly http = inject(HttpClient);
	readonly on = signal(false);

	constructor(){
		this.load();
		setInterval(() => this.load(), 500)
	}

	toggle(){
		this.http.post<{ on:boolean}>('/api/pin/toggle', null).subscribe({
			next: x =>this.on.set(x.on),
			error: () => this.on.set(false),
		});
	}

	private load(){
		this.http.get<{on: boolean}>('/api/pin').subscribe({
			next: x => this.on.set(x.on),
			error: () => this.on.set(false),
		})
	}
}
