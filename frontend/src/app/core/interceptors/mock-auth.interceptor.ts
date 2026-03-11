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
  if (req.method === 'GET' && req.url.includes('/api/users/me')) {
    const authHeader = req.headers.get('Authorization') ?? '';
    const token = authHeader.replace('Bearer ', '');

    try {
      const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(atob(base64));
      const account = MOCK_ACCOUNTS.find(a => a.user.id === payload.sub);

      if (account) {
        return of(new HttpResponse({status: 200, body: account.user}));
      }
    } catch {
      // невалідний токен — повернемо 401
    }

    return throwError(() => new HttpErrorResponse({status: 401}));
  }

  return next(req);
};
