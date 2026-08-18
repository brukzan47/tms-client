import { Component } from '@angular/core';
import { DashboardSummaryComponent } from './features/dashboard-summary/dashboard-summary.component';
import { EnrollmentListComponent } from './features/enrollment-list/enrollment-list.component';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [
    EnrollmentListComponent,
    DashboardSummaryComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
}
