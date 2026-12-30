import { Component } from '@angular/core';

@Component({
    selector: 'app-auth-layout',
    standalone: false,
    styles: `
        :host {
            display: block;
        }
    `,
    templateUrl: './auth-layout.component.html',
})
export class AuthLayoutComponent {}
