import { Injectable, inject } from '@angular/core';
import {
  HttpClient
} from '@angular/common/http';

import {
  Observable
} from 'rxjs';

import {
  Enrollment
} from '../models/enrollment.model';

export interface EnrollStudentRequest {
  studentId: number;
}

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {

  private readonly http =
    inject(HttpClient);

  private readonly baseUrl =
    'https://localhost:7180/api/v1/enrollments';

  // ========================================================
  // GET ALL
  // ========================================================

  getAll(): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(this.baseUrl);
  }

  // ========================================================
  // GET BY ID
  // ========================================================

  getById(
    enrollmentId: number | string
  ): Observable<Enrollment> {
    return this.http.get<Enrollment>(
      `${this.baseUrl}/${enrollmentId}`
    );
  }

  // ========================================================
  // APPROVE
  // ========================================================

  approve(
    enrollmentId: number | string
  ): Observable<unknown> {
    return this.http.put(
      `${this.baseUrl}/${enrollmentId}/approve`,
      {}
    );
  }

  // ========================================================
  // DELETE
  // ========================================================

  delete(
    enrollmentId: number | string
  ): Observable<void> {
    return this.http.delete<void>(
      `${this.baseUrl}/${enrollmentId}`
    );
  }
}