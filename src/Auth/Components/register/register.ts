import { Component, inject } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { AuthService } from "../../Services/auth.service";
import { CreateUser } from "../../Models/user-create.model";
import { Router } from "@angular/router";


@Component({
    selector: 'app-register',
    imports: [ReactiveFormsModule, CommonModule],
    templateUrl: './register.html',
})
export class Register {


    authService = inject(AuthService)

    fb = inject(FormBuilder);

    formSubmitted = false;
    route = inject(Router);


    registerForm = this.fb.group({
        name: ['', [Validators.required,Validators.maxLength(50)]],
        email: ['', [Validators.required, Validators.email,Validators.maxLength(50)]],
        password: ['', [Validators.required, Validators.minLength(6)]],
    });

    onSubmit() {
        console.log("submit");
        
        this.formSubmitted = true;
        if (this.registerForm.valid) {
            const newUser : CreateUser = {
                name: this.registerForm.value.name ?? '',
                email: this.registerForm.value.email ?? '',
                password: this.registerForm.value.password ?? '',
            }
            this.authService.register(newUser).subscribe({
                next: (response) => {
                    alert('Registration successful');
                    this.registerForm.reset();
                    this.formSubmitted = false;
                    this.route.navigate(['/login']);
                    console.log(response);
                },
                error: (error) => {
                    console.log(error);
                    alert('Registration failed');
                }
            });
        } else {
            alert('Please fill in all fields correctly.');
        }
    }

    isInvalid(controlName: string) {
        const control = this.registerForm.get(controlName);
        return control?.invalid && (control?.touched || this.formSubmitted);
    }
}