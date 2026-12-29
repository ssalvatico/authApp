import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ValidatorService } from '../../services/validator.service';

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

  public myForm = this.fb.group({
    name: ['',[Validators.required],[]],
    email: ['',[Validators.required, Validators.pattern(this.validatorService.emailPattern)],[]],
    password: ['',[Validators.required, Validators.minLength(6)],[]],
    password2: ['',[Validators.required],[]],
  },{
    validators: [
      this.validatorService.fieldOneEqualsFieldTwo('password', 'password2'),
    ]
  })

  isNotValidField( field:string ){
    return this.validatorService.isNotValidField(this.myForm, field);
  }

  onSave(){
    console.log(this.myForm.errors);
    this.myForm.markAllAsTouched()
  }
}
