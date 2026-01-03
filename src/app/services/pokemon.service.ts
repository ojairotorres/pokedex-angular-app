import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment'; // Importe o environment

@Injectable({ providedIn: 'root' })
export class PokemonService {

  // O Service agora não sabe QUEM é a API, ele apenas obedece o environment
  private readonly API = environment.apiUrl;

  constructor(private http: HttpClient) {}

  listAll(): Observable<any[]> {
    return this.http.get<any[]>(this.API);
  }
}
