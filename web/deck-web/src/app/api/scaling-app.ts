import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';

@Service()
export class ScalingApp {

	private readonly http = inject(HttpClient);
	readonly state = signal(false);

	constructor() {
		this.http.get<{ state: boolean }>('/api/ls/toggle').subscribe(x => this.state.set(x.state));
	}

	toggle(){
		this.http.post<{state: boolean}>('/api/ls/toggle',null).subscribe(x => this.state.set(x.state));
	}
}
