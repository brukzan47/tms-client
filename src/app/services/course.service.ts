import {
  Service,
  inject
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  map
} from 'rxjs/operators';

import {
  Course,
  CourseDetail
} from '../models/course.model';

interface V2CourseResponse {
  data: Course[];

  meta: {
    totalCount: number;
    page: number;
    pageSize: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };

  links: {
    self: string;
    next: string | null;
    prev: string | null;
    enroll: string;
  };
}

@Service()
export class CourseService {

  private http =
    inject(HttpClient);

  private baseUrl =
    'https://localhost:5001/api/v2/courses';

  getAll(
    page = 1,
    pageSize = 50
  ) {

    return this.http
      .get<V2CourseResponse>(
        this.baseUrl,
        {
          params: {
            page: page.toString(),
            pageSize:
              pageSize.toString()
          }
        }
      )
      .pipe(
        map(response =>
          response.data
        )
      );
  }

  getById(id: string) {

    return this.http
      .get<CourseDetail>(
        `${this.baseUrl}/${id}`
      );

  }
}