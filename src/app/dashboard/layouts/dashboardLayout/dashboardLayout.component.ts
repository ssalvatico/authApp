import { Component, computed, inject } from '@angular/core';
import { AuthService } from '../../../auth/services/auth.service';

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

  public user = computed( () => this.authService.currentUser() );

  // get user(){
  //   return this.authService.currentUser();
  // }
}
