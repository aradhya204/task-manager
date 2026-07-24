import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="glass-panel login-card animate-in">
        <div class="brand">
          <div class="logo"></div>
          <h2>Task Manager</h2>
          <p>Sign in or create an account</p>
        </div>
        
        <form (ngSubmit)="onSubmit()">
          <div class="form-group" *ngIf="isRegistering">
            <label>Name</label>
            <input type="text" [(ngModel)]="name" name="name" placeholder="John Doe" required />
          </div>
          
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="email" name="email" placeholder="you@example.com" required />
          </div>
          
          <div class="form-group">
            <label>Password</label>
            <input type="password" [(ngModel)]="password" name="password" placeholder="••••••••" required />
          </div>

          <div class="error" *ngIf="errorMessage">{{ errorMessage }}</div>

          <button type="submit" class="btn btn-primary submit-btn" [disabled]="loading">
            {{ loading ? 'Processing...' : (isRegistering ? 'Sign Up' : 'Sign In') }}
          </button>
        </form>

        <div class="toggle-mode">
          <button type="button" class="btn-text" (click)="toggleMode()">
            {{ isRegistering ? 'Already have an account? Sign In' : 'Need an account? Sign Up' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 20px;
      background: radial-gradient(circle at top right, var(--primary), transparent 40%),
                  radial-gradient(circle at bottom left, var(--secondary), transparent 40%);
    }

    .login-card {
      width: 100%;
      max-width: 420px;
      padding: 40px;
    }

    .brand {
      text-align: center;
      margin-bottom: 30px;
    }
    
    .logo {
      width: 48px;
      height: 48px;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      border-radius: 12px;
      margin: 0 auto 16px;
      box-shadow: var(--shadow-glow);
    }

    .brand h2 {
      font-size: 24px;
      margin-bottom: 8px;
    }

    .brand p {
      color: var(--text-muted);
      font-size: 14px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group label {
      display: block;
      margin-bottom: 8px;
      font-size: 14px;
      color: var(--text-muted);
    }

    .submit-btn {
      width: 100%;
      padding: 12px;
      font-size: 16px;
      margin-top: 10px;
    }

    .toggle-mode {
      margin-top: 24px;
      text-align: center;
    }

    .btn-text {
      background: none;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      font-size: 14px;
      transition: var(--transition);
    }

    .btn-text:hover {
      color: var(--text-main);
    }

    .error {
      color: var(--danger);
      font-size: 14px;
      margin-bottom: 15px;
      text-align: center;
    }
  `]
})
export class LoginComponent {
  isRegistering = false;
  name = '';
  email = '';
  password = '';
  loading = false;
  errorMessage = '';

  constructor(private authService: AuthService) {}

  toggleMode() {
    this.isRegistering = !this.isRegistering;
    this.errorMessage = '';
  }

  onSubmit() {
    if (!this.email || !this.password) return;
    if (this.isRegistering && !this.name) return;

    this.loading = true;
    this.errorMessage = '';

    const obs = this.isRegistering 
      ? this.authService.register(this.name, this.email, this.password)
      : this.authService.login(this.email, this.password);

    obs.subscribe({
      next: () => {
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Authentication failed';
      }
    });
  }
}
