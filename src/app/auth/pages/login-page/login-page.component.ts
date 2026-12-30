import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ValidatorService } from '../../services/validator.service';
import { AuthService } from '../../services/auth.service';

import { AlertPopup } from '../../alert-popup';
import { Router } from '@angular/router';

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
export class LoginPageComponent {

    private fb = inject( FormBuilder );
    private validatorService = inject( ValidatorService );
    private authService = inject( AuthService );
    private router = inject( Router );

    public myForm: FormGroup = this.fb.group({
        email: ['',[Validators.required, Validators.pattern(this.validatorService.emailPattern)],[]],
        password: ['',[Validators.required, Validators.minLength(6)],[]], //! Intentar que los validadores del formulario sean los mismos que el backend
    })

    login(){
        if (this.myForm.invalid) {
            this.myForm.markAllAsTouched();
            return;
        }
        const {email, password} = this.myForm.value;
        this.authService.login(email, password)
            .subscribe({
                next: () => this.router.navigateByUrl('/dashboard'),
                error: (text) => {
                    AlertPopup.fire({ title: 'Error', text, icon: 'error' });
                }
            });
    }
}
