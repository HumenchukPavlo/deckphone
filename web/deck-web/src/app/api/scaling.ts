import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';

@Service()
export class Scaling {

	private readonly http = inject(HttpClient);
	readonly on = signal(false);

	constructor() {
		this.http.get<{ state: boolean }>('/api/scaling').subscribe(x => this.on.set(x.state));
	}

	toggle(){
		this.http.post<{state: boolean}>('/api/scaling/toggle',null).subscribe(x => this.on.set(x.state));
	}
}
