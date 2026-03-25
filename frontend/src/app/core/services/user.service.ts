import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {IUser} from '../interfaces/user.interface';
import {IChangePasswordRequest, IUpdateProfileRequest} from '../interfaces/update-profile.interface';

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

  public updateMe(data: IUpdateProfileRequest): Observable<IUser> {
    return this._http.put<IUser>('/api/users/me', data);
  }

  public changePassword(data: IChangePasswordRequest): Observable<void> {
    return this._http.put<void>('/api/users/me/password', data);
  }

  public delete(id: string): Observable<void> {
    return this._http.delete<void>(`/api/users/${id}`);
  }
}
