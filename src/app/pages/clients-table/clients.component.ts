import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ClientsService } from './clients.service';
import { Client } from './clients.service';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './clients.component.html'
})
export class ClientsComponent implements OnInit {
  clients = signal<Client[]>([]);
  activeCount = signal<number>(0);

  constructor(private clientsService: ClientsService) {}

  ngOnInit(): void {
    this.clients.set(this.clientsService.getClients());
    this.activeCount.set(this.clientsService.getActiveCount());
  }

  onToggleSuspend(email: string): void {
    this.clientsService.suspendClient(email);
    this.clients.set([...this.clientsService.getClients()]);
    this.activeCount.set(this.clientsService.getActiveCount());
  }

  onDelete(email: string): void {
    if (confirm('¿Está seguro que desea eliminar este cliente?')) {
      this.clientsService.deleteClient(email);
      this.clients.set([...this.clientsService.getClients()]);
      this.activeCount.set(this.clientsService.getActiveCount());
    }
  }

  onCreateClient(): void {
    alert('Funcionalidad: Crear nuevo cliente');
  }

  onEdit(email: string): void {
    alert(`Editar cliente: ${email}`);
  }

  formatBalance(balance: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(balance);
  }
}
