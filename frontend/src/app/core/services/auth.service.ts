import {Injectable, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {Observable, tap} from 'rxjs';
import {IJwtPayload} from '../interfaces/jwt-payload.interface';
import {ILoginRequest, ILoginResponse} from '../interfaces/auth.interface';

const TOKEN_KEY = 'auth_token';

@Injectable({providedIn: 'root'})
export class AuthService {
  private readonly _isLoggedIn = signal(this.hasValidToken());

  public readonly isLoggedIn = this._isLoggedIn.asReadonly();

  public constructor(
    private readonly _http: HttpClient,
    private readonly _router: Router,
  ) {
  }

  public login(credentials: ILoginRequest): Observable<ILoginResponse> {
    return this._http.post<ILoginResponse>('/api/auth/login', credentials).pipe(
      tap(res => this.setToken(res.token)),
    );
  }

  public getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  public setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
    this._isLoggedIn.set(true);
  }

  public removeToken(): void {
    localStorage.removeItem(TOKEN_KEY);
    this._isLoggedIn.set(false);
  }

  public hasValidToken(): boolean {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return false;

    try {
      const payload = this._decodePayload(token);
      const isExpired = payload.exp * 1000 < Date.now();
      if (isExpired) {
        localStorage.removeItem(TOKEN_KEY);
        return false;
      }
      return true;
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      return false;
    }
  }

  public getUser(): IJwtPayload | null {
    const token = this.getToken();
    if (!token) return null;
    try {
      return this._decodePayload(token);
    } catch {
      return null;
    }
  }

  public isAdmin(): boolean {
    return this.getUser()?.role === 'Admin';
  }

  public logout(): void {
    this.removeToken();
    this._router.navigate(['/login']);
  }

  private _decodePayload(token: string): IJwtPayload {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
        .join('')
    );
    return JSON.parse(json);
  }
}
