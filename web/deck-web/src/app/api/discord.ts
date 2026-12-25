import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';

@Service()
export class Discord {

	private readonly http = inject(HttpClient);
	readonly muted = signal(false);

	constructor() {
		this.http.get<{ muted: boolean }>('/api/discord/state').subscribe(x => this.muted.set(x.muted));
	}

	toggleMic() {
		this.http.post<{ muted: boolean }>('/api/discord/mute', null).subscribe(x => this.muted.set(x.muted));
	}

	disconnect() {
		this.http.post<void>('/api/discord/disconnect', null).subscribe();
	}

}
