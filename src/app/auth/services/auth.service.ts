import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { env } from '../../../environments/environment';
import { catchError, from, map, Observable, of, switchMap, throwError } from 'rxjs';
import { User, AuthStatus, LoginResponse, CheckTokenResponse } from '../interfaces';

@Injectable({providedIn: 'root'})
export class AuthService {
    private readonly baseUrl: string = env.baseURL;
    private httpClient = inject( HttpClient );
    
    private _currentUser = signal<User|null>(null);
    private _authStatus = signal<AuthStatus>( AuthStatus.checking );

    public currentUser = computed( () => this._currentUser() );
    public authStatus = computed( () => this._authStatus() );

    constructor(){
        this.checkAuthStatus().subscribe();
    }

    private setAuthentication(user:User, token:string): boolean {
        this._currentUser.set(user);
        this._authStatus.set(AuthStatus.authenticated);
        this.storeToCookies('token', token);
        return true;
    }

    register(name:string, email:string, password:string): Observable<boolean>{
        const url = `${this.baseUrl}/auth/register`;
        const body = {name, email, password};

        return this.httpClient.post<User>( url, body )
            .pipe(
                map( () => true ),
                catchError( err => throwError( () => err.error?.message ?? 'No se pudo conectar con el servidor' ) ),
            )
    }

    login(email:string, password:string): Observable<boolean> {
        const url = `${this.baseUrl}/auth/login`;
        const body = { email, password };

        return this.httpClient.post<LoginResponse>( url, body )
            .pipe(
                map( ({user, token}) => this.setAuthentication(user, token) ),
                catchError( err => throwError( () => err.error?.message ?? 'No se pudo conectar con el servidor' ) ),
            )
    }

    logout(){
        this._authStatus.set(AuthStatus.notAuthenticated);
        this._currentUser.set(null);
        this.deleteFromCookies('token');
    }

    checkAuthStatus(): Observable<boolean> {
        const url = `${this.baseUrl}/auth/check-token`;
        return from(this.loadFromCookies('token'))
            .pipe(
                switchMap( token => {
                    if (!token) {
                        this._authStatus.set(AuthStatus.notAuthenticated);
                        return of(false);
                    }
                    const headers = new HttpHeaders()
                        .set('Authorization', `Bearer ${token}`);

                    return this.httpClient.get<CheckTokenResponse>(url, { headers })
                        .pipe(
                            map( ({ user, token }) => this.setAuthentication(user, token) ),
                            catchError(() => {
                                this._authStatus.set(AuthStatus.notAuthenticated);
                                return of(false);
                            })
                        );
                })
            );
    }


    storeToCookies(key:string, value:string){
        cookieStore.set(key, value);
    }

    async loadFromCookies(key:string){
        const cookie = await cookieStore.get(key);
        return cookie?.value ?? null;
    }

    async deleteFromCookies(key:string){
        await cookieStore.delete(key);
    }
}