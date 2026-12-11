import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class Volume {

	apiUrl: string = '';
  	private readonly http = inject(HttpClient);

	up(){
		const url = `${this.apiUrl}/api/volume/up`;
		return this.http.post<void>(url,null);
	}
}
