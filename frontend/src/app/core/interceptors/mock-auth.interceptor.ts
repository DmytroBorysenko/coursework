import {HttpErrorResponse, HttpInterceptorFn, HttpResponse} from '@angular/common/http';
import {of, throwError} from 'rxjs';
import {MOCK_ACCOUNTS} from '../mocks/mock-users';
import {IUser} from '../interfaces/user.interface';

function buildMockToken(user: IUser): string {
  const encode = (obj: object): string =>
    btoa(JSON.stringify(obj)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');

  const header = encode({alg: 'HS256', typ: 'JWT'});
  const payload = encode({
    sub: user.id,
    email: user.email,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + 86400, // 24 години
  });

  return `${header}.${payload}.mock_signature`;
}

function _getAccountFromToken(authHeader: string | null) {
  const token = (authHeader ?? '').replace('Bearer ', '');
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(base64));
    return MOCK_ACCOUNTS.find(a => a.user.id === payload.sub) ?? null;
  } catch {
    return null;
  }
}

export const mockAuthInterceptor: HttpInterceptorFn = (req, next) => {
  // POST /api/auth/login
  if (req.method === 'POST' && req.url.includes('/api/auth/login')) {
    const {email, password} = req.body as { email: string; password: string };
    const account = MOCK_ACCOUNTS.find(
      a => a.credentials.email === email && a.credentials.password === password,
    );

    if (account) {
      return of(new HttpResponse({
        status: 200,
        body: {token: buildMockToken(account.user)},
      }));
    }

    return throwError(() => new HttpErrorResponse({
      status: 401,
      error: {message: 'Невірний email або пароль'},
    }));
  }

  // GET /api/users/me
  if (req.method === 'GET' && req.url.endsWith('/api/users/me')) {
    const account = _getAccountFromToken(req.headers.get('Authorization'));
    if (!account) return throwError(() => new HttpErrorResponse({status: 401}));
    return of(new HttpResponse({status: 200, body: account.user}));
  }

  // PUT /api/users/me — оновлення профілю
  if (req.method === 'PUT' && req.url.endsWith('/api/users/me')) {
    const account = _getAccountFromToken(req.headers.get('Authorization'));
    if (!account) return throwError(() => new HttpErrorResponse({status: 401}));

    const body = req.body as { firstName: string; lastName: string; phone: string | null };
    account.user = {...account.user, ...body};
    return of(new HttpResponse({status: 200, body: account.user}));
  }

  // PUT /api/users/me/password — зміна пароля
  if (req.method === 'PUT' && req.url.includes('/api/users/me/password')) {
    const account = _getAccountFromToken(req.headers.get('Authorization'));
    if (!account) return throwError(() => new HttpErrorResponse({status: 401}));

    const {currentPassword, newPassword} = req.body as { currentPassword: string; newPassword: string };
    if (account.credentials.password !== currentPassword) {
      return throwError(() => new HttpErrorResponse({
        status: 400,
        error: {message: 'Невірний поточний пароль'},
      }));
    }
    account.credentials.password = newPassword;
    return of(new HttpResponse({status: 200}));
  }

  return next(req);
};
