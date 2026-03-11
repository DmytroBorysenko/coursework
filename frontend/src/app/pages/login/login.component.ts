import {Component, signal} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {AuthService} from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  protected readonly form: FormGroup;
  protected readonly isLoading = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly showPassword = signal(false);

  public constructor(
    private readonly _fb: FormBuilder,
    private readonly _auth: AuthService,
    private readonly _router: Router,
  ) {
    this.form = this._fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  protected onSubmit(): void {
    if (this.form.invalid || this.isLoading()) return;

    this.errorMessage.set('');
    this.isLoading.set(true);

    this._auth.login(this.form.getRawValue()).subscribe({
      next: () => this._router.navigate(['/business-cards']),
      error: (err) => {
        this.errorMessage.set(
          err.status === 401
            ? 'Невірний email або пароль'
            : 'Щось пішло не так. Спробуйте ще раз.',
        );
        this.isLoading.set(false);
      },
    });
  }

  protected togglePassword(): void {
    this.showPassword.update(v => !v);
  }

  protected isFieldInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control?.invalid && control.touched);
  }
}
