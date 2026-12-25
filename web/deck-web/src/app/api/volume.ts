import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class Volume {

  	private readonly http = inject(HttpClient);

	up(){
		this.http.post<void>('/api/volume/up', null).subscribe();
	}
	mute(){
		this.http.post<void>('/api/volume/mute', null).subscribe();
	}
	down(){
		this.http.post<void>('/api/volume/down', null).subscribe();
	}
}
