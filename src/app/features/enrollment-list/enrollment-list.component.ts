import { Component, effect, inject, viewChild } from '@angular/core';
import {
  MatTableDataSource,
  MatTableModule
} from '@angular/material/table';
import {
  MatPaginator,
  MatPaginatorModule
} from '@angular/material/paginator';
import {
  MatSort,
  MatSortModule
} from '@angular/material/sort';

import { EnrollmentStore } from '../../store/enrollment.store';
import { Enrollment } from '../../models/enrollment.model';

@Component({
  selector: 'tms-enrollment-list',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatSortModule
  ],
  templateUrl: './enrollment-list.component.html',
  styleUrl: './enrollment-list.component.scss'
})
export class EnrollmentListComponent {

  readonly store = inject(EnrollmentStore);

  readonly displayedColumns = [
    'studentName',
    'courseName',
    'status',
    'actions'
  ];

  // Connects the store data to the Angular Material table.
  readonly dataSource = new MatTableDataSource<Enrollment>();

  // Angular signal-based view queries.
  readonly paginator = viewChild.required(MatPaginator);
  readonly sort = viewChild.required(MatSort);

  constructor() {

    // Update the table whenever store entities change.
    effect(() => {
      this.dataSource.data = this.store.entities();
    });

    // Connect paginator and sorting to the Material data source.
    effect(() => {
      this.dataSource.paginator = this.paginator();
      this.dataSource.sort = this.sort();
    });

    // Load enrollments when the component is created.
    this.store.loadEnrollments();
  }
}
