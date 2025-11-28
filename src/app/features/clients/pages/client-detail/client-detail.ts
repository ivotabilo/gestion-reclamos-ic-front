import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-client-detail',
  imports: [FormsModule],
  templateUrl: './client-detail.html',
  styleUrl: './client-detail.scss',
})
export class ClientDetailComponent {

  // Mock inicial — luego conectarás la API
client = signal({
  id: '25',
  name: 'Juan Pérez',
  contactEmail: 'juan.perez@example.com',
  phone: '+541112345678',
  active: true,
});

activeTab = signal<'detalle' | 'notas'>('detalle');  // Ajustado para clientes, ej: 'detalle' o 'notas internas'

internalNote = '';

selectedActive = this.client().active ? 'Activo' : 'Inactivo';

clientStatuses = [
  'Activo',
  'Inactivo',
  'Suspendido',
  'Eliminado'
];

constructor(private router: Router) {}

save() {
  console.log('Nota interna:', this.internalNote);
  console.log('Nuevo estado:', this.selectedActive);

  // acá enviarías la data a la API
  alert('Cambios guardados');

  this.router.navigate(['/clients']);
}

cancel() {
  this.router.navigate(['/clients']);
}
}
