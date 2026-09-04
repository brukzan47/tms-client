import {
  computed,
  inject
} from '@angular/core';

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
  removeEntity,
  withEntities
} from '@ngrx/signals/entities';

import {
  rxMethod
} from '@ngrx/signals/rxjs-interop';

import {
  EMPTY,
  catchError,
  concatMap,
  pipe,
  tap
} from 'rxjs';

import {
  EnrollmentService
} from '../services/enrollment.service';

import {
  Enrollment
} from '../models/enrollment.model';


export const EnrollmentStore =
  signalStore(

    {
      providedIn: 'root'
    },

    // ========================================================
    // STATE
    // ========================================================

    withState({

      isLoading: false,

      error:
        null as string | null

    }),

    // ========================================================
    // ENTITIES
    // ========================================================

    withEntities<Enrollment>(),

    // ========================================================
    // COMPUTED
    // ========================================================

    withComputed((store) => ({

      // ------------------------------------------------------
      // PENDING
      // ------------------------------------------------------

      pendingCount: computed(() =>
        store
          .entities()
          .filter(
            enrollment =>
              enrollment.status === 'Pending'
          )
          .length
      ),

      // ------------------------------------------------------
      // APPROVED
      // ------------------------------------------------------

      approvedCount: computed(() =>
        store
          .entities()
          .filter(
            enrollment =>
              enrollment.status === 'Approved'
          )
          .length
      ),

      // ------------------------------------------------------
      // REJECTED
      // ------------------------------------------------------

      rejectedCount: computed(() =>
        store
          .entities()
          .filter(
            enrollment =>
              enrollment.status === 'Rejected'
          )
          .length
      ),

      // ------------------------------------------------------
      // TOTAL
      // ------------------------------------------------------

      totalCount: computed(() =>
        store.entities().length
      )

    })),

    // ========================================================
    // METHODS
    // ========================================================

    withMethods(
      (
        store,
        api = inject(EnrollmentService)
      ) => ({

        // ====================================================
        // LOAD ENROLLMENTS
        // ====================================================

        loadEnrollments:
          rxMethod<void>(
            pipe(

              // ------------------------------------------------
              // START LOADING
              // ------------------------------------------------

              tap(() => {

                patchState(
                  store,
                  {
                    isLoading: true,
                    error: null
                  }
                );

              }),

              // ------------------------------------------------
              // API CALL
              // ------------------------------------------------

              concatMap(() =>

                api
                  .getAll()
                  .pipe(

                    // ------------------------------------------
                    // SUCCESS
                    // ------------------------------------------

                    tap((response: any) => {

                      console.log(
                        'Enrollments loaded:',
                        response
                      );

                      const rows = Array.isArray(response)
                        ? response
                        : (response?.items ?? response?.data ?? []);

                      patchState(
                        store,

                        setAllEntities(rows),

                        {
                          isLoading: false,
                          error: null
                        }
                      );

                    }),

                    // ------------------------------------------
                    // ERROR
                    // ------------------------------------------

                    catchError((error) => {

                      console.error(
                        'Failed to load enrollments:',
                        error
                      );

                      patchState(
                        store,
                        {
                          isLoading: false,

                          error:
                            error?.error?.detail ??
                            error?.error?.message ??
                            error?.message ??
                            'Failed to load enrollments.'
                        }
                      );

                      return EMPTY;
                    })

                  )

              )

            )
          ),

        // ====================================================
        // APPROVE ENROLLMENT
        // ====================================================

        approveEnrollment:
          rxMethod<string>(
            pipe(

              // ------------------------------------------------
              // OPTIMISTIC UPDATE
              // ------------------------------------------------

              tap(
                (enrollmentId) => {

                  console.log(
                    'Approving enrollment:',
                    enrollmentId
                  );

                  patchState(
                    store,

                    updateEntity({
                      id: enrollmentId,

                      changes: {
                        status: 'Approved'
                      }
                    })
                  );

                }
              ),

              // ------------------------------------------------
              // API CALL
              // ------------------------------------------------

              concatMap(
                (enrollmentId) =>

                  api
                    .approve(enrollmentId)
                    .pipe(

                      // ----------------------------------------
                      // SUCCESS
                      // ----------------------------------------

                      tap((response) => {

                        console.log(
                          'Approval successful:',
                          enrollmentId
                        );

                        console.log(
                          'Approval response:',
                          response
                        );

                        patchState(
                          store,
                          {
                            error: null
                          }
                        );

                      }),

                      // ----------------------------------------
                      // ERROR
                      // ----------------------------------------

                      catchError((error) => {

                        console.error(
                          'Approval error:',
                          error
                        );

                        // --------------------------------------
                        // ROLLBACK
                        // --------------------------------------

                        patchState(
                          store,

                          updateEntity({
                            id: enrollmentId,

                            changes: {
                              status: 'Pending'
                            }
                          })
                        );

                        const errorMessage =
                          error?.error?.detail ??
                          error?.error?.title ??
                          error?.error?.message ??
                          error?.message ??
                          'Server rejected the approval.';

                        patchState(
                          store,
                          {
                            error: errorMessage
                          }
                        );

                        return EMPTY;
                      })

                    )

              )

            )
          ),

        // ====================================================
        // DELETE ENROLLMENT
        // ====================================================

        deleteEnrollment:
          rxMethod<string>(
            pipe(

              // ------------------------------------------------
              // OPTIMISTIC DELETE
              // ------------------------------------------------

              tap(
                (enrollmentId) => {

                  console.log(
                    'Deleting enrollment:',
                    enrollmentId
                  );

                  patchState(
                    store,

                    removeEntity(
                      enrollmentId
                    )
                  );

                }
              ),

              // ------------------------------------------------
              // API CALL
              // ------------------------------------------------

              concatMap(
                (enrollmentId) =>

                  api
                    .delete(enrollmentId)
                    .pipe(

                      // ----------------------------------------
                      // SUCCESS
                      // ----------------------------------------

                      tap(() => {

                        console.log(
                          'Delete successful:',
                          enrollmentId
                        );

                        patchState(
                          store,
                          {
                            error: null
                          }
                        );

                      }),

                      // ----------------------------------------
                      // ERROR
                      // ----------------------------------------

                      catchError((error) => {

                        console.error(
                          'Delete failed:',
                          enrollmentId,
                          error
                        );

                        patchState(
                          store,
                          {
                            error:
                              error?.error?.detail ??
                              error?.error?.message ??
                              error?.message ??
                              'Failed to delete enrollment.'
                          }
                        );

                        // --------------------------------------
                        // RELOAD AFTER FAILURE
                        // --------------------------------------

                        api
                          .getAll()
                          .subscribe({

                            next: (response: any) => {

                              const rows = Array.isArray(response)
                                ? response
                                : (response?.items ?? response?.data ?? []);

                              patchState(
                                store,

                                setAllEntities(rows),

                                {
                                  error: null
                                }
                              );

                            },

                            error: (reloadError) => {

                              console.error(
                                'Failed to reload enrollments:',
                                reloadError
                              );

                              patchState(
                                store,
                                {
                                  error:
                                    'Failed to reload enrollments.'
                                }
                              );

                            }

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