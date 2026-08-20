import { Component, computed, input } from '@angular/core';
import { Enrollment } from '../../models/enrollment.model';

@Component({
  selector: 'tms-analytics-chart',
  standalone: true,

  template: `
    <section class="analytics-chart">
      <h2>Enrollment Analytics</h2>

      <div class="chart">

        <!-- Approved -->
        <div class="bar-group">
          <div
            class="bar approved"
            [style.height.px]="approvedHeight()">
          </div>

          <span>Approved</span>

          <strong>
            {{ approvedCount() }}
          </strong>
        </div>

        <!-- Pending -->
        <div class="bar-group">
          <div
            class="bar pending"
            [style.height.px]="pendingHeight()">
          </div>

          <span>Pending</span>

          <strong>
            {{ pendingCount() }}
          </strong>
        </div>

        <!-- Rejected -->
        <div class="bar-group">
          <div
            class="bar rejected"
            [style.height.px]="rejectedHeight()">
          </div>

          <span>Rejected</span>

          <strong>
            {{ rejectedCount() }}
          </strong>
        </div>

      </div>

      <p class="total">
        Total records: {{ data().length }}
      </p>
    </section>
  `,

  styleUrl: './analytics-chart.component.scss'
})
export class AnalyticsChartComponent {

  // Signal input
  data = input.required<Enrollment[]>();


  // ============================================================
  // APPROVED
  // ============================================================

  approvedCount = computed(() =>
    this.data().filter(
      enrollment => enrollment.status === 'Approved'
    ).length
  );

  approvedHeight = computed(() => {
    const count = this.approvedCount();

    return Math.max(20, count * 3);
  });


  // ============================================================
  // PENDING
  // ============================================================

  pendingCount = computed(() =>
    this.data().filter(
      enrollment => enrollment.status === 'Pending'
    ).length
  );

  pendingHeight = computed(() => {
    const count = this.pendingCount();

    return Math.max(20, count * 3);
  });


  // ============================================================
  // REJECTED
  // ============================================================

  rejectedCount = computed(() =>
    this.data().filter(
      enrollment => enrollment.status === 'Rejected'
    ).length
  );

  rejectedHeight = computed(() => {
    const count = this.rejectedCount();

    return Math.max(20, count * 3);
  });
}