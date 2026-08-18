import { computed, inject } from '@angular/core';

import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState
} from '@ngrx/signals';

import {
  setAllEntities,
  updateEntity,
  withEntities
} from '@ngrx/signals/entities';

import { rxMethod } from '@ngrx/signals/rxjs-interop';

import {
  EMPTY,
  catchError,
  concatMap,
  pipe,
  tap
} from 'rxjs';

import { EnrollmentService } from '../services/enrollment.service';
import { Enrollment } from '../models/enrollment.model';

export const EnrollmentStore = signalStore(
  {
    providedIn: 'root'
  },

  withState({
    isLoading: false,
    error: null as string | null
  }),

  withEntities<Enrollment>(),

  withComputed((store) => ({
    pendingCount: computed(() =>
      store.entities().filter(
        enrollment => enrollment.status === 'Pending'
      ).length
    ),

    approvedCount: computed(() =>
      store.entities().filter(
        enrollment => enrollment.status === 'Approved'
      ).length
    ),

    rejectedCount: computed(() =>
      store.entities().filter(
        enrollment => enrollment.status === 'Rejected'
      ).length
    ),

    totalCount: computed(() =>
      store.entities().length
    )
  })),

  withMethods(
    (
      store,
      api = inject(EnrollmentService)
    ) => ({

      loadEnrollments: rxMethod<void>(
        pipe(

          tap(() => {
            patchState(store, {
              isLoading: true,
              error: null
            });
          }),

          concatMap(() =>
            api.getAll().pipe(

              tap((rows) => {
                patchState(
                  store,
                  setAllEntities(rows),
                  {
                    isLoading: false,
                    error: null
                  }
                );
              }),

              catchError((err) => {

                patchState(store, {
                  isLoading: false,
                  error:
                    err?.message ??
                    'Failed to load enrollments.'
                });

                return EMPTY;
              })
            )
          )
        )
      ),

      approveEnrollment: rxMethod<string>(
        pipe(

          tap((id) => {

            patchState(
              store,

              updateEntity({
                id,
                changes: {
                  status: 'Approved'
                }
              })
            );
          }),

          concatMap((id) =>
            api.approve(id).pipe(

              catchError(() => {

                patchState(
                  store,

                  updateEntity({
                    id,
                    changes: {
                      status: 'Pending'
                    }
                  })
                );

                patchState(store, {
                  error:
                    'Server rejected the approval. ' +
                    'Check enrollment constraints.'
                });

                return EMPTY;
              })
            )
          )
        )
      )
    })
  )
);
