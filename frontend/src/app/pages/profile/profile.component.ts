import {Component, computed, OnInit, signal} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {UserService} from '../../core/services/user.service';
import {IUser} from '../../core/interfaces/user.interface';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent implements OnInit {
  protected readonly user = signal<IUser | null>(null);

  protected readonly userInitials = computed(() => {
    const u = this.user();
    if (!u) return '?';
    return `${u.firstName[0]}${u.lastName[0]}`.toUpperCase();
  });

  protected readonly memberSince = computed(() => {
    const u = this.user();
    if (!u) return '';
    return new Date(u.createdAt).toLocaleDateString('uk-UA', {month: 'long', year: 'numeric'});
  });

  protected readonly profileForm: FormGroup;
  protected readonly passwordForm: FormGroup;

  protected readonly isSavingProfile = signal(false);
  protected readonly isSavingPassword = signal(false);
  protected readonly profileSuccess = signal(false);
  protected readonly passwordSuccess = signal(false);
  protected readonly profileError = signal('');
  protected readonly passwordError = signal('');
  protected readonly showCurrentPwd = signal(false);
  protected readonly showNewPwd = signal(false);

  public constructor(
    private readonly _userService: UserService,
    private readonly _fb: FormBuilder,
  ) {
    this.profileForm = this._fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      phone: [''],
    });

    this.passwordForm = this._fb.group({
      currentPassword: ['', [Validators.required, Validators.minLength(6)]],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  public ngOnInit(): void {
    this._userService.getMe().subscribe({
      next: (user) => {
        this.user.set(user);
        this.profileForm.patchValue({
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone ?? '',
        });
      },
    });
  }

  protected onSaveProfile(): void {
    if (this.profileForm.invalid || this.isSavingProfile()) return;

    this.profileError.set('');
    this.profileSuccess.set(false);
    this.isSavingProfile.set(true);

    const {firstName, lastName, phone} = this.profileForm.getRawValue();

    this._userService.updateMe({firstName, lastName, phone: phone || null}).subscribe({
      next: (updated) => {
        this.user.set(updated);
        this.profileSuccess.set(true);
        this.isSavingProfile.set(false);
        setTimeout(() => this.profileSuccess.set(false), 3000);
      },
      error: () => {
        this.profileError.set('Не вдалось зберегти. Спробуйте ще раз.');
        this.isSavingProfile.set(false);
      },
    });
  }

  protected onChangePassword(): void {
    if (this.passwordForm.invalid || this.isSavingPassword()) return;

    this.passwordError.set('');
    this.passwordSuccess.set(false);
    this.isSavingPassword.set(true);

    this._userService.changePassword(this.passwordForm.getRawValue()).subscribe({
      next: () => {
        this.passwordForm.reset();
        this.passwordSuccess.set(true);
        this.isSavingPassword.set(false);
        setTimeout(() => this.passwordSuccess.set(false), 3000);
      },
      error: (err) => {
        this.passwordError.set(
          err.status === 400 ? 'Невірний поточний пароль' : 'Помилка. Спробуйте ще раз.',
        );
        this.isSavingPassword.set(false);
      },
    });
  }

  protected isFieldInvalid(form: FormGroup, field: string): boolean {
    const control = form.get(field);
    return !!(control?.invalid && control.touched);
  }

  protected toggleCurrentPwd(): void {
    this.showCurrentPwd.update(v => !v);
  }

  protected toggleNewPwd(): void {
    this.showNewPwd.update(v => !v);
  }
}
