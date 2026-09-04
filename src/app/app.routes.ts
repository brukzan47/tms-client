import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'login',

    loadComponent: () =>
      import(
        './features/login/login.component'
      ).then(
        m => m.LoginComponent
      )
  },

  {
    path: 'dashboard',

    loadComponent: () =>
      import(
        './features/instructor-dashboard/instructor-dashboard.component'
      ).then(
        m => m.InstructorDashboardComponent
      )
  },

  {
    path: 'enroll',

    loadComponent: () =>
      import(
        './features/enrollment-form/enrollment-form'
      ).then(
        m => m.EnrollmentFormComponent
      )
  },

  {
    path: 'enrollments',

    loadComponent: () =>
      import(
        './features/enrollment-list/enrollment-list.component'
      ).then(
        m => m.EnrollmentListComponent
      )
  },

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];
