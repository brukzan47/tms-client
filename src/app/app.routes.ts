import { Routes } from '@angular/router';

export const routes: Routes = [

  // ============================
  // LOGIN
  // ============================
  {
    path: 'login',

    loadComponent: () =>
      import(
        './features/login/login.component'
      )
      .then(
        m => m.LoginComponent
      )
  },


  // ============================
  // DASHBOARD
  // ============================
  {
    path: 'dashboard',

    loadComponent: () =>
      import(
        './features/instructor-dashboard/instructor-dashboard.component'
      )
      .then(
        m => m.InstructorDashboardComponent
      )
  },


  // ============================
  // ENROLLMENT
  // ============================
  {
    path: 'enroll',

    loadComponent: () =>
      import(
        './features/enrollment-form/enrollment-form'
      )
      .then(
        m => m.EnrollmentFormComponent
      )
  },


  // ============================
  // DEFAULT
  // ============================
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },


  // ============================
  // UNKNOWN ROUTES
  // ============================
  {
    path: '**',
    redirectTo: 'login'
  }

];
