
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../Services/auth.service';
import {  LoginUser } from '../../Models/user-login.model';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],   
  templateUrl: './login.html',
})
export class Login {
 
    
    fb = inject(FormBuilder);
    authService = inject(AuthService);

    loginForm: FormGroup = this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
    });

    formSubmitted = false;

    onSubmit() {
        this.formSubmitted = true;
        if (this.loginForm.valid) {
            const loginData : LoginUser = this.loginForm.value;
            this.authService.login(loginData).subscribe({
                next: (response) => {
                    alert('Login successful');
                    this.loginForm.reset();
                    this.formSubmitted = false;
                    console.log(response.token);
                    
                },
                error: (error) => {
                    console.log(error);
                    alert('Login failed');
                }
            });
        } else {
            alert('Please fill in all fields correctly.');
        }
    }

    isInvalid(controlName: string) {
        const control = this.loginForm.get(controlName);
        return control?.invalid && (control?.touched || this.formSubmitted);
    }
}