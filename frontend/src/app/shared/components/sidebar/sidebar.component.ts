import {Component, computed, input, OnInit, output, signal} from '@angular/core';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';
import {AuthService} from '../../../core/services/auth.service';
import {UserService} from '../../../core/services/user.service';
import {IUser} from '../../../core/interfaces/user.interface';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit {
  public readonly isOpen = input<boolean>(false);
  public readonly closeRequest = output<void>();

  protected readonly currentUser = signal<IUser | null>(null);

  protected readonly userInitials = computed(() => {
    const user = this.currentUser();
    if (!user) return '?';
    return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
  });

  protected readonly isAdmin = computed(() => this.currentUser()?.role === 'Admin');

  public constructor(
    private readonly _auth: AuthService,
    private readonly _userService: UserService,
    private readonly _router: Router,
  ) {}

  public ngOnInit(): void {
    this._userService.getMe().subscribe({
      next: (user) => this.currentUser.set(user),
    });
  }

  protected onNavClick(): void {
    // закрити sidebar на мобільній після переходу
    this.closeRequest.emit();
  }

  protected onLogout(): void {
    this._auth.logout();
  }
}
