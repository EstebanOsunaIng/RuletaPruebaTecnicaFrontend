import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, map, Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSubject = new BehaviorSubject<any>(false);
  user$: Observable<any> = this.userSubject.asObservable();
  user!: any;
  private BASE_URL: string = 'http://localhost:3000/api/auth'; // Ajusta según tu backend

  constructor(private http: HttpClient) {
    const user = this.getLocalStorage('user');
    if (user) {
      this.userSubject.next(JSON.parse(user));
    }
  }

  // ✅ Registro
  register(data: any) {
    return this.http.post(`${this.BASE_URL}/register`, data);
  }

  // ✅ Login con token y user en localStorage
  login(credentials: any) {
    return this.http.post(`${this.BASE_URL}/login`, credentials).pipe(
      tap((resp: any) => {
        console.log(resp);

        if (resp.user) {
          this.saveLocalStorage('user', JSON.stringify(resp.user));
          this.user = JSON.parse(localStorage.getItem('user') as any) || {};
          this.userSubject.next(this.user);
        }
        if (resp.token) {
          this.saveLocalStorage('token', resp.token);
        }
      })
    );
  }

  // ✅ Verifica si el usuario sigue autenticado
  verifyUser() {
    return this.http.get<any>(`${this.BASE_URL}/re-new-token`, { headers: this.getHeaders() }).pipe(
      map((data) => {
        console.log(data);

        if (data && data.user && data.token) {
          this.saveLocalStorage('token', data.token);
          this.saveLocalStorage('user', JSON.stringify(data.user));
          return true;
        }
        return false;
      }),
      catchError((error) => {
        console.error(error);
        this.deleteLocalStorage('token');
        this.deleteLocalStorage('user');
        return of(false);
      })
    );
  }

  // ✅ Roles
  hasRole(expectedRoles: string[]): boolean {
    const userStr = localStorage.getItem('user');
    if (!userStr) return false;

    const user = JSON.parse(userStr);
    return expectedRoles.includes(user.role);
  }

  // ✅ Setea usuario manualmente
  setUser(user: any) {
    this.userSubject.next(user);
    this.saveLocalStorage('user', JSON.stringify(user));
  }

  // ✅ Logout
  logout() {
    this.deleteLocalStorage('token');
    this.deleteLocalStorage('user');
    this.userSubject.next(null);
  }

  // ✅ Helpers LocalStorage
  saveLocalStorage(key: string, value: any) {
    localStorage.setItem(key, value);
  }

  deleteLocalStorage(key: string) {
    localStorage.removeItem(key);
  }

  getLocalStorage(key: string) {
    return localStorage.getItem(key) || '';
  }

  // ✅ Headers con token
  getHeaders() {
    const token = localStorage.getItem('token') ?? '';
    return new HttpHeaders().set('X-Token', token);
  }

  // ✅ Obtener usuario actual
  getCurrentUser() {
    return this.userSubject.value;
  }
}
