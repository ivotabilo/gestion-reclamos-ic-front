import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ClientService } from '../../services/client';
import { Router, ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './client-form.html'
})
export class ClientFormComponent {
  constructor(
     private router: Router
  ){}
  private fb = inject(FormBuilder);
  private clientService = inject(ClientService);
 

  form = this.fb.group({
    name: ['', Validators.required],
    contact: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    active: [true],
  });

  save() {
    if (this.form.invalid) return;

    this.clientService.createClient(this.form.value)
      .subscribe({
        next: () => alert('Cliente creado correctamente'),
        error: () => alert('Error al crear el cliente')
      });
  }
  cancel(): void {
    this.router.navigate(['/clients']);
  }
}
