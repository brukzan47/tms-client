import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import {
  AuthService,
  LoginRequest
} from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  username = '';
  password = '';

  loading = false;
  error = '';

  async login(): Promise<void> {
    this.loading = true;
    this.error = '';

    const credentials: LoginRequest = {
      username: this.username,
      password: this.password
    };

    try {
      await this.authService.login(credentials);

      await this.router.navigate(['/']);

    } catch (error) {
      console.error('Login failed:', error);

      this.error =
        'Invalid username or password.';
    } finally {
      this.loading = false;
    }
  }
}
