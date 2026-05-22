import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interfész a bérlés adatszerkezetéhez
export interface Berles {
  id?: number;
  chef_id: number;
  customer_name: string;
  start_date: string;
  end_date: string;
  total_price: number;
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8000/api/berlesek';

  constructor(private http: HttpClient) { }

  getBerlesek(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  createBerles(berles: Berles): Observable<any> {
    return this.http.post(this.apiUrl, berles);
  }

  deleteBerles(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}