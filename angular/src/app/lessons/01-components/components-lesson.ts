import { JsonPipe } from '@angular/common';
import { Component, computed, OnInit, signal } from '@angular/core';
import { debounce, email, form, FormField, required } from '@angular/forms/signals';
import { LinkedSignals } from './linked-signals/linked-signals';

@Component({
  selector: 'app-components-lesson',
  imports: [FormField, JsonPipe, LinkedSignals],
  templateUrl: './components-lesson.html',
  styleUrl: './components-lesson.css',
})
export class ComponentsLesson implements OnInit {
  protected readonly Array = Array;
  loginModel = signal<LoginData>({
    email: '',
    password: '',
    agreeToTerms: true,
    plan: ' ',
  });

  loginForm = form(this.loginModel, (schemaPath) => {
    debounce(schemaPath.email, 500);
    required(schemaPath.email, { message: 'Email is required.' });
    email(schemaPath.email, { message: 'Please enter a valid mail address.' });
  });

  ngOnInit(): void {}

  handleClickButton(event: any): void {
    console.log(event);
    // Update the value programmatically
    this.loginForm.email().value.set('alice@wonderland.com');
  }

  onSubmit(event: Event) {
    event.preventDefault();
    // Perform login logic here
    const credentials = this.loginModel();
    console.log('Logging in with:', credentials);
    // e.g., await this.authService.login(credentials);
  }
}

interface LoginData {
  email: string;
  password: string;
  agreeToTerms: boolean;
  plan: string;
}
