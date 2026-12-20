import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class Discord {

	private readonly http = inject(HttpClient);

	state() {
		const url = "/api/discord/state";
		return this.http.get<{ muted: boolean }>(url);
	}
	mute() {
		const url = "/api/discord/mute";
		return this.http.post<{ muted: boolean }>(url, null);
	}
	disconnect() {
		const url = "/api/discord/disconnect";
		return this.http.post<void>(url, null);
	}

}
