import { Component } from '@angular/core';

@Component({
  selector: 'app-login-page',
  standalone: false,
  styles: `
    :host {
      display: block;
    }
  `,
  templateUrl: './login-page.component.html',
})
export class LoginPageComponent {}
