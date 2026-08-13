import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import {
  rxResource
} from '@angular/core/rxjs-interop';

import {
  RouterLink
} from '@angular/router';

import {
  CommonModule
} from '@angular/common';

import {
  Course
} from '../../models/course.model';

import {
  CourseCardComponent
} from '../../ui/course-card/course-card';

import {
  CourseService
} from '../../services/course.service';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,

  imports: [
    CommonModule,
    CourseCardComponent,
    RouterLink
  ],

  templateUrl:
    './student-dashboard.component.html',

  styleUrl:
    './student-dashboard.component.scss'
})
export class StudentDashboardComponent {

  private api =
    inject(CourseService);

  studentName =
    signal('Liya Kebede');

  earnedCredits =
    signal(45);

  graduationStatus =
    computed(() =>
      this.earnedCredits() >= 120
        ? 'Eligible for Graduation'
        : 'In Progress'
    );

  selectedCourse =
    signal<Course | null>(null);

  coursesResource =
    rxResource({
      stream: () =>
        this.api.getAll()
    });

  registerForClass(): void {

    this.earnedCredits.update(
      credits =>
        credits + 3
    );

  }

  handleEnroll(
    course: Course
  ): void {

    this.selectedCourse.set(
      course
    );

    console.log(
      'Enrollment requested for:',
      course.title
    );
  }
}