import { Injectable } from '@angular/core';
import { AbstractControl, FormGroup, ValidationErrors } from '@angular/forms';

@Injectable({providedIn: 'root'})
export class ValidatorService {

    public emailPattern:string = '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$';

    fieldOneEqualsFieldTwo(field1:string, field2:string){
        return ( formGroup:AbstractControl ): ValidationErrors | null => {
            const fieldvalue1 = formGroup.get(field1)?.value;
            const fieldvalue2 = formGroup.get(field2)?.value;

            return fieldvalue1 !== fieldvalue2 ? { notEqual: true } : null;
        }
    }
}