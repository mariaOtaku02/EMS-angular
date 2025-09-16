import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.html'
})
export class AuthComponent implements OnInit {
  loginForm: FormGroup; // 👈 This is fine if initialized below
  isLoginMode = true;
  isLoading = false;
  error = '';

  constructor(private fb: FormBuilder) {
    // Initialize form here
    this.loginForm = this.fb.group({
      username: [''],
      password: ['']
    });
  }

  ngOnInit(): void {
    // No need to re-init here
  }

  onSubmit() {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }

  onSwitchMode() {
    this.isLoginMode = !this.isLoginMode;
    this.error = '';
  }
}
