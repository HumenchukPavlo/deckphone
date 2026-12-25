import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';

@Service()
export class Pip {
	private readonly http = inject(HttpClient);
	readonly on = signal(false);

	constructor(){
		this.http.get<{ on: boolean}>('/api/pip').subscribe(x => this.on.set(x.on));
	}

	toggle(){
		this.http.post<{on:boolean}>('/api/pip/toggle',null).subscribe({
			next: x => this.on.set(x.on),
			error:() => this.on.set(false),
			
		});
	}
}
