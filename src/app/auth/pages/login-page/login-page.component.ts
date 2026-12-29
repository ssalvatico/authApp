import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ValidatorService } from '../../services/validator.service';
import { AuthService } from '../../services/auth.service';

import Swal from 'sweetalert2';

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
  private validatorService = inject(ValidatorService);
  private authService = inject( AuthService );

  public myForm: FormGroup = this.fb.group({
    email: ['',[Validators.required, Validators.pattern(this.validatorService.emailPattern)],[]],
    password: ['',[Validators.required, Validators.minLength(6)],[]], //! Intentar que los validadores del formulario sean los mismos que el backend
  })

  login(){
    const {email, password} = this.myForm.value;
    this.authService.login(email, password)
      .subscribe({
        next: () => console.log('ta bien'),
        error: (message) => {
          Swal.fire('Error', message, 'error');
        }
      })
  }
  
  
}
