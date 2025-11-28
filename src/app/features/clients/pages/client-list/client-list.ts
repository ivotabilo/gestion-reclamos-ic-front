import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { Router } from '@angular/router';
import { Client } from '../../../../shared/models/client';
import { ClientFormComponent } from '../client-form/client-form';



@Component({
  selector: 'app-client-list',
  imports: [CommonModule, FormsModule ],
  templateUrl: './client-list.html',
  styleUrl: './client-list.scss',
})
export class ClientList implements OnInit {
  clients: Client[] = [];  // Raw data array (fetch or mock this)
  filteredClients: Client[] = [];  // Filtered/paginated data for display
  searchText: string = '';  // For search input
  currentPage: number = 1;  // Current page
  totalPages: number = 1;  // Total pages
  pageSize: number = 10;  // Items per page (adjust as needed)

constructor(
    // private clientService: ClientService,  // If using a service
    private router: Router  // For goToDetail navigation
  ) {}
ngOnInit(): void {
    this.loadClients();  // Fetch or load data on init
  }

  addNewClient(): void {
    this.router.navigate(['/clients/new']);  // Navega a la ruta de creación (ajusta si tu ruta es diferente)
  }

  // Load clients (mock data or from service)
  private loadClients(): void {
    // Mock data example - replace with service call
    this.clients = [
{
"id": "1",
"name": "Juan Pérez",
"contactEmail": "juan.perez@example.com",
"phone": "+1234567890",
"active": true
},
{
"id": "2",
"name": "María López",
"contactEmail": "maria.lopez@example.com",
"phone": "+0987654321",
"active": false
},
{
"id": "3",
"name": "Carlos Ramírez",
"contactEmail": "carlos.ramirez@example.com",
"phone": "+1122334455",
"active": true
},
{
"id": "4",
"name": "Ana Gómez",
"contactEmail": "ana.gomez@example.com",
"phone": "+5566778899",
"active": true
},
{
"id": "5",
"name": "Luis Martínez",
"contactEmail": "luis.martinez@example.com",
"phone": "+6677889900",
"active": false
}
];

    // If using service:
    // this.clientService.getClients().subscribe(clients => {
    //   this.clients = clients;
    //   this.applyFilters();
    // });
    
    this.applyFilters();  // Initial filter/pagination
  }

  // Apply search filter and update pagination
  applyFilters(): void {
    let filtered = this.clients;

    if (this.searchText) {
      const searchLower = this.searchText.toLowerCase();
      filtered = filtered.filter(client => 
        client.name.toLowerCase().includes(searchLower)
      );
    }

    this.totalPages = Math.ceil(filtered.length / this.pageSize);
    this.filteredClients = filtered.slice(
      (this.currentPage - 1) * this.pageSize,
      this.currentPage * this.pageSize
    );
  }

  // Navigate to detail page
  goToDetail(id: number): void {
    this.router.navigate(['/clients', id]);  // Adjust route as needed
  }

  // Change page
  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.applyFilters();
    }
  }
}
