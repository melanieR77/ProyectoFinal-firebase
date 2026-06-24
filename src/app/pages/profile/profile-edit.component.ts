import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-profile-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile-edit.component.html',
})
export class ProfileEditComponent {
  profileForm: FormGroup;
  saved = false;

  user = {
    name: 'Melanie Ramos',
    email: 'melanieramos@gmail.com',
    avatar: 'https://i.pravatar.cc/150?img=47',
  };

  constructor(private fb: FormBuilder) {
    this.profileForm = this.fb.group({
      nombres:    ['Melanie', [Validators.required]],
      apellidos:  ['Ramos', [Validators.required]],
      telefono:   [''],
      email:      [this.user.email, [Validators.required, Validators.email]],
      identidad:  [''],
      nacimiento: [''],
    });
  }

  get nombres()    { return this.profileForm.get('nombres')!; }
  get apellidos()  { return this.profileForm.get('apellidos')!; }
  get telefono()   { return this.profileForm.get('telefono')!; }
  get emailCtrl()  { return this.profileForm.get('email')!; }
  get identidad()  { return this.profileForm.get('identidad')!; }
  get nacimiento() { return this.profileForm.get('nacimiento')!; }

  onSave() {
    if (this.profileForm.invalid) { this.profileForm.markAllAsTouched(); return; }
    this.saved = true;
    setTimeout(() => this.saved = false, 3000);
  }
}
