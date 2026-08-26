import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';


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

  private readonly http = inject(HttpClient);

  currentUser = signal<TmsUser | null>(null);


  hasRole(role: string): boolean {
    const user = this.currentUser();

    return (
      user?.role === role ||
      user?.role === 'Admin'
    );
  }


  async login(
    credentials: LoginRequest
  ): Promise<void> {

    // The server sets the HttpOnly authentication
    // cookie in the Set-Cookie response header.
    await firstValueFrom(
      this.http.post<void>(
        '/api/auth/login',
        credentials
      )
    );


    // The browser automatically sends the authentication
    // cookie because the credentials interceptor uses
    // withCredentials: true.
    const user =
      await firstValueFrom(
        this.http.get<TmsUser>(
          '/api/auth/me'
        )
      );


    this.currentUser.set(user);
  }


  async logout(): Promise<void> {

    await firstValueFrom(
      this.http.post<void>(
        '/api/auth/logout',
        {}
      )
    );

    this.currentUser.set(null);
  }


  async loadCurrentUser(): Promise<void> {

    try {

      const user =
        await firstValueFrom(
          this.http.get<TmsUser>(
            '/api/auth/me'
          )
        );

      this.currentUser.set(user);

    } catch {

      this.currentUser.set(null);
    }
  }
}
