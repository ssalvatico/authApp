import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { env } from '../../../environments/environment';
import { catchError, map, Observable, of, tap, throwError } from 'rxjs';
import { User, AuthStatus, LoginResponse } from '../interfaces';

@Injectable({providedIn: 'root'})
export class AuthService {
    private readonly baseUrl: string = env.baseURL;
    private httpClient = inject( HttpClient );
    
    private _currentUser = signal<User|null>(null);
    private _authStatus = signal<AuthStatus>( AuthStatus.checking );

    public currentUser = computed( () => this._currentUser() );
    public authStatus = computed( () => this._authStatus() );

    login(email:string, password:string): Observable<boolean> {
        const url = `${this.baseUrl}/auth/login`;
        const body = { email, password };

        return this.httpClient.post<LoginResponse>( url, body )
            .pipe(
                tap( ({user, token}) => {
                    this._currentUser.set(user);
                    this._authStatus.set(AuthStatus.authenticated);
                    cookieStore.set('token', token);
                }),
                map( () => true ),
                catchError( err => throwError( () => err.error.message ) ),
            )

        return of(true);
    }

}