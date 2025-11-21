import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-claim-detail',
  standalone: true,
  imports: [FormsModule, DatePipe],
  templateUrl: './claim-detail.html'
})
export class ClaimDetailComponent {

  // Mock inicial — luego conectarás la API
  claim = signal({
    id: 25,
    subject: 'No puedo acceder a mi cuenta',
    createdAt: new Date(),
    createdBy: 'Juan Pérez',
    status: 'Abierto',
    agent: 'Maria López',
    clientMessage: 'Hola, no puedo ingresar a mi cuenta desde ayer...',
  });

  activeTab = signal<'cliente' | 'interno'>('cliente');

  internalNote = '';
  agentReply = '';

  claimStatuses = [
    'Abierto',
    'Tomado',
    'En análisis',
    'Escalado',
    'Vencido',
    'Cerrado'
  ];

  selectedStatus = this.claim().status;

  constructor(private router: Router) {}

  save() {
    console.log('Nota interna:', this.internalNote);
    console.log('Respuesta agente:', this.agentReply);
    console.log('Nuevo estado:', this.selectedStatus);

    // acá enviarías la data a la API
    alert('Cambios guardados');

    this.router.navigate(['/claims']);
  }

  cancel() {
    this.router.navigate(['/claims']);
  }
}
