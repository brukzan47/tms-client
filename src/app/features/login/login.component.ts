import {
  Component,
  inject
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';

import {
  Router
} from '@angular/router';

import {
  AuthService,
  LoginRequest
} from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl:
    './login.component.html',
  styleUrl:
    './login.component.scss'
})
export class LoginComponent {

  private readonly authService =
    inject(AuthService);

  private readonly router =
    inject(Router);

  username = '';

  password = '';

  loading = false;

  error = '';

  async login(): Promise<void> {

    if (this.loading) {
      return;
    }

    const username =
      this.username.trim();

    if (!username || !this.password) {

      this.error =
        'Username and password are required.';

      return;
    }

    this.loading = true;

    this.error = '';

    const credentials:
      LoginRequest = {

        username,

        password:
          this.password
      };

    try {

      console.log(
        'Signing in...'
      );

      await this.authService.login(
        credentials
      );

      console.log(
        'Login successful'
      );

      await this.router.navigate([
        '/dashboard'
      ]);

      console.log(
        'Navigation complete'
      );

    } catch (error: any) {

      console.error(
        'Login failed:',
        error
      );

      if (error?.status === 401) {

        this.error =
          'Invalid username or password.';

      } else if (error?.status === 404) {

        this.error =
          'Login API endpoint was not found. Check the API URL.';

      } else {

        this.error =
          error?.error?.detail ??
          error?.error?.message ??
          'Unable to sign in. Please try again.';
      }

    } finally {

      this.loading = false;
    }
  }
}
