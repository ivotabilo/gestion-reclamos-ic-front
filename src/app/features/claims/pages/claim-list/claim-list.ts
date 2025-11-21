import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

export interface ClaimMock {
  id: number;
  subject: string;
  createdAt: string;
  agent?: string | null;
  status: 'open' | 'taken' | 'closed' | 'expired';
}

@Component({
  selector: 'app-claim-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './claim-list.html'
})
export class ClaimListComponent implements OnInit {

  // Datos mock
  claims: ClaimMock[] = [];

  // Lista que muestra la tabla (paginada)
  filteredClaims: ClaimMock[] = [];

  // Filtros & búsqueda
  searchText = '';
  filterStatus: 'all' | ClaimMock['status'] = 'all';
  filterAgent: 'all' | 'none' | string = 'all';
  agents: string[] = [];
  selectedAgent = 'all'; // <-- definido para evitar el error

  // Paginación
  pageSize = 5;
  currentPage = 1;
  totalPages = 1;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // mock data
    this.claims = [
      { id: 101, subject: 'Problema con el acceso a la plataforma', createdAt: '2025-11-10T14:20:00', agent: 'María Gómez', status: 'taken' },
      { id: 102, subject: 'Carga de datos incorrecta en el sistema', createdAt: '2025-11-11T09:15:00', agent: null, status: 'open' },
      { id: 103, subject: 'Solicitud de cierre de cuenta', createdAt: '2025-11-09T18:40:00', agent: 'Juan Pérez', status: 'closed' },
      { id: 104, subject: 'Error crítico en módulo de reclamos', createdAt: '2025-11-07T10:00:00', agent: null, status: 'expired' },
      { id: 105, subject: 'No carga la app en móviles', createdAt: '2025-11-12T12:00:00', agent: 'María Gómez', status: 'taken' },
      { id: 106, subject: 'Solicitud de soporte - consulta técnica', createdAt: '2025-11-13T08:20:00', agent: null, status: 'open' },
      { id: 107, subject: 'Reporte: inconsistencia en reportes', createdAt: '2025-11-14T11:05:00', agent: 'Lucía Ramos', status: 'open' }
    ];

    // preparar lista única de agentes (sin nulls)
    this.agents = Array.from(new Set(this.claims.map(c => c.agent).filter(Boolean) as string[]));

    // aseguramos selectedAgent consistente
    this.selectedAgent = 'all';

    // aplicar filtros iniciales
    this.applyFilters();
  }

  applyFilters() {
    let result = [...this.claims];

    // búsqueda por texto (subject o agent)
    if (this.searchText?.trim()) {
      const txt = this.searchText.toLowerCase();
      result = result.filter(c =>
        c.subject.toLowerCase().includes(txt) ||
        (c.agent ? c.agent.toLowerCase().includes(txt) : false)
      );
    }

    // filtro por estado
    if (this.filterStatus !== 'all') {
      result = result.filter(c => c.status === this.filterStatus);
    }

    // filtro por agente
    if (this.filterAgent !== 'all') {
      if (this.filterAgent === 'none') {
        result = result.filter(c => !c.agent);
      } else {
        result = result.filter(c => c.agent === this.filterAgent);
      }
    }

    // paginación
    this.totalPages = Math.max(1, Math.ceil(result.length / this.pageSize));
    if (this.currentPage > this.totalPages) this.currentPage = this.totalPages;

    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.filteredClaims = result.slice(start, end);
  }

  // navegación a página específica
  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.applyFilters();
  }

  // ir al detalle
  goToDetail(id: number) {
    this.router.navigate(['/claims', id]);
  }

  // estilos por estado
  getStatusStyle(status: string) {
    return {
      open: 'text-blue-600 bg-blue-50 border-blue-200',
      taken: 'text-orange-600 bg-orange-50 border-orange-200',
      closed: 'text-green-700 bg-green-50 border-green-200',
      expired: 'text-red-700 bg-red-50 border-red-200'
    }[status] ?? 'text-gray-700';
  }
}
