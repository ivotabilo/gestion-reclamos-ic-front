import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Client } from '../../../shared/models/client';


export interface createClientDto {
  nombre:string;
}

export interface updateClientDto{
  nombre:string;
}



@Injectable({
  providedIn: 'root',
})
export class ClientsService {
  private baseUrl = "/api/clients";

  constructor(private http: HttpClient) {}

  getAll(): Observable<Client[]> {
    return this.http.get<Client[]>(this.baseUrl);
  }

  create(client: Client): Observable<Client> {
    return this.http.post<Client>(this.baseUrl, client);
  }
}