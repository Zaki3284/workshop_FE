import {Component, inject} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {AsyncPipe} from '@angular/common';
import {AuthService} from '../../services/auth-service';
import {DangerMessage} from '../../components/danger-message/danger-message';

@Component({
  selector: 'app-login-component',
  imports: [ReactiveFormsModule, AsyncPipe, DangerMessage],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);

  loginForm = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });

  error$ = this.authService.error$;
  isLoading = false;

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      const { username, password } = this.loginForm.value;

      this.authService.login({ username: username!, password: password! }).subscribe({
        next: () => {
          this.isLoading = false;
          this.router.navigateByUrl('/home');
        },
        error: () => {
          this.isLoading = false;
        }
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

  get username() { return this.loginForm.get('username'); }
  get password() { return this.loginForm.get('password'); }
}
