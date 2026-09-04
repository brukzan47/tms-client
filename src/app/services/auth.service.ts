import {
  Injectable,
  inject,
  signal
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  firstValueFrom
} from 'rxjs';

import {
  environment
} from '../../environments/environment';

export interface TmsUser {
  displayName: string;
  role: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly http =
    inject(HttpClient);

  private readonly apiUrl =
    `${environment.apiUrl}/auth`;

  readonly currentUser =
    signal<TmsUser | null>(null);

  hasRole(role: string): boolean {

    const user =
      this.currentUser();

    return (
      user?.role === role ||
      user?.role === 'Admin'
    );
  }

  async login(
    credentials: LoginRequest
  ): Promise<void> {

    const loginUrl =
      `${this.apiUrl}/login`;

    console.log(
      'POST:',
      loginUrl
    );

    console.log(
      'Username:',
      credentials.username
    );

    await firstValueFrom(
      this.http.post(
        loginUrl,
        credentials,
        {
          withCredentials: true,
          headers: {
            'Content-Type':
              'application/json'
          }
        }
      )
    );

    console.log(
      'Login request successful'
    );

    const user =
      await firstValueFrom(
        this.http.get<TmsUser>(
          `${this.apiUrl}/me`,
          {
            withCredentials: true
          }
        )
      );

    console.log(
      'Current user:',
      user
    );

    this.currentUser.set(user);
  }

  async logout(): Promise<void> {

    await firstValueFrom(
      this.http.post(
        `${this.apiUrl}/logout`,
        {},
        {
          withCredentials: true
        }
      )
    );

    this.currentUser.set(null);
  }

  async loadCurrentUser(): Promise<void> {

    try {

      const user =
        await firstValueFrom(
          this.http.get<TmsUser>(
            `${this.apiUrl}/me`,
            {
              withCredentials: true
            }
          )
        );

      this.currentUser.set(user);

    } catch {

      this.currentUser.set(null);
    }
  }
}
