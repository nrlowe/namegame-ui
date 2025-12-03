// src/app/core/api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

export interface ApiResponse {
  isGameTimed: boolean;
  message: string;
  response: number;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiBase;

  constructor(private http: HttpClient) {}

  gameChoiceSelection(isGameTimed: boolean): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(`${this.base}/`, { params: {value:isGameTimed }});
  }
}
