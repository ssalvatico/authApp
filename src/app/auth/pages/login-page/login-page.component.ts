import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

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
  public myForm: FormGroup = this.fb.group({
    email: ['',[Validators.required, Validators.email],[]], //TODO mejorar el validator con regex
    password: ['',[Validators.required, Validators.minLength(6)],[]], //! Intentar que los validadores del formulario sean los mismos que el backend
  })

  login(){
    console.log( this.myForm.value );
  }
  
  
}
