import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {IUser} from '../interfaces/user.interface';

@Injectable({providedIn: 'root'})
export class UserService {
  public constructor(private readonly _http: HttpClient) {
  }

  public getMe(): Observable<IUser> {
    return this._http.get<IUser>('/api/users/me');
  }

  public getAll(): Observable<IUser[]> {
    return this._http.get<IUser[]>('/api/users');
  }

  public update(id: string, data: Partial<IUser>): Observable<IUser> {
    return this._http.put<IUser>(`/api/users/${id}`, data);
  }

  public delete(id: string): Observable<void> {
    return this._http.delete<void>(`/api/users/${id}`);
  }
}
