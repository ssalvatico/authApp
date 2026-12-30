import { Component, computed, effect, inject, signal } from '@angular/core';
import { AuthService } from './auth/services/auth.service';
import { AuthStatus } from './auth/interfaces';
import { Router } from '@angular/router';

@Component({
    selector: 'app-root',
    standalone: false,
    styleUrl: './app.component.css',
    templateUrl: './app.component.html',
})
    export class App {
    protected readonly title = signal('authApp');

    private router = inject( Router );
    private authService = inject( AuthService );
    public checkedAuthentication = computed<boolean>(()=>{
        if(this.authService.authStatus() === AuthStatus.checking){
            return false;
        }
        return true;
    });

    public authStatusChangedEffect = effect(() => {
        switch(this.authService.authStatus()){

            case AuthStatus.checking:
            return;

            case AuthStatus.authenticated:
                this.router.navigateByUrl('/dashboard');
            return;

            case AuthStatus.notAuthenticated:
                this.router.navigateByUrl('/auth/login');
            return;
        }
    })
}
