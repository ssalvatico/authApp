import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ValidatorService } from '../../services/validator.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { AlertPopup } from '../../alert-popup';

@Component({
    selector: 'app-register-page',
    standalone: false,
    styles: `
        :host {
            display: block;
        }
    `,
    templateUrl: './register-page.component.html',
})
export class RegisterPageComponent {

    private fb = inject( FormBuilder );
    private validatorService = inject(ValidatorService);
    private authService = inject( AuthService );
    private router = inject( Router );

    public myForm:FormGroup = this.fb.group({
        name: ['',[Validators.required, Validators.pattern(/\S/)],[]],
        email: ['',[Validators.required, Validators.pattern(this.validatorService.emailPattern)],[]],
        password: ['',[Validators.required, Validators.minLength(6)],[]],
        password2: ['',[Validators.required],[]],
    },{
        validators: [
            this.validatorService.fieldOneEqualsFieldTwo('password', 'password2'),
        ]
    })

    isNotValidField( field:string ){
        const control = this.myForm.get(field);
        return control?.invalid && control?.touched;
    }

    register(){
        if (this.myForm.invalid) {
            this.myForm.markAllAsTouched();
            return;
        }
        const {name, password, email} = this.myForm.value;
        this.authService.register(name, email, password)
            .subscribe({
                next: () => this.router.navigateByUrl('/auth/login'),
                error: (text) => {
                    AlertPopup.fire({ title: 'Error', text, icon: 'error' });
                }
            });
    }
}
