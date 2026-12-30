import { Component, computed, inject } from '@angular/core';
import { AuthService } from '../../../auth/services/auth.service';
import { Router } from '@angular/router';

@Component({
    standalone: false,
    templateUrl: './dashboardLayout.component.html',
    styles: `
    :host {
        display: block;
    }
    `,
})
export class DashboardLayoutComponent {
    private authService = inject( AuthService );
    private router = inject( Router );

    public user = computed( () => this.authService.currentUser() );

    // get user(){
    //   return this.authService.currentUser();
    // }

    onLogOut(){
        this.authService.logout();
        // this.router.navigateByUrl('/');
    }
}
