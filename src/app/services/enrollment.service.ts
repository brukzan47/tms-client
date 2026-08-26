import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Enrollment } from '../models/enrollment.model';

type EnrollmentListResponse =
  | Enrollment[]
  | {
      entities?: unknown;
      items?: unknown;
      data?: unknown;
      value?: unknown;
      $values?: unknown;
    };

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {
  private http = inject(HttpClient);
  private baseUrl = 'https://localhost:7180/api/v2/enrollments';

  getAll(): Observable<Enrollment[]> {
    return this.http
      .get<EnrollmentListResponse>(this.baseUrl)
      .pipe(
        map((response) =>
          this.toEnrollmentArray(response)
        )
      );
  }

  approve(id: string): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${id}/approve`, {});
  }

  private toEnrollmentArray(response: EnrollmentListResponse): Enrollment[] {
    if (Array.isArray(response)) {
      return response;
    }

    const candidates = [
      response.entities,
      response.items,
      response.data,
      response.value,
      response.$values
    ];

    return candidates.find(Array.isArray) ?? [];
  }
  
}
