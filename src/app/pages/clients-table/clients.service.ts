import { Injectable } from '@angular/core';

export interface Client {
  email: string; name: string; balance: number;
  status: 'Activo' | 'Suspendido'; lastTransaction: string; registrationDate: string;
}

@Injectable({ providedIn: 'root' })
export class ClientsService {
  private clients: Client[] = [
    { email: 'juan.perez@domain.com', name: 'Juan Pérez', balance: 1250.00, status: 'Suspendido', lastTransaction: '24/Dic/2025 11:30:15', registrationDate: '15-Nov-2024' },
    { email: 'maria.gonzalez@domain.com', name: 'María González', balance: 45.75, status: 'Activo', lastTransaction: '24/Dic/2025 09:12:03', registrationDate: '10-Dic-2024' },
    { email: 'carlos.rodriguez@domain.com', name: 'Carlos Rodríguez', balance: 2100.20, status: 'Activo', lastTransaction: '24/Dic/2025 09:12:03', registrationDate: '01-Ene-2025' },
    { email: 'ana.garcia@domain.com', name: 'Ana García', balance: 279.75, status: 'Activo', lastTransaction: '24/Dic/2025 09:12:03', registrationDate: '01-Ene-2025' },
    { email: 'juan.gonzalez@domain.com', name: 'María Rodríguez', balance: 2100.20, status: 'Activo', lastTransaction: '24/Dic/2025 09:12:03', registrationDate: '01-Ene-2025' },
    { email: 'maria.garzez@domain.com', name: 'Ania Gonzalez', balance: 45.75, status: 'Activo', lastTransaction: '24/Dic/2025 09:12:03', registrationDate: '01-Ene-2025' },
    { email: 'carlos.perez@domain.com', name: 'Carlos Rodríguez', balance: 200.00, status: 'Activo', lastTransaction: '24/Dic/2025 09:12:03', registrationDate: '01-Ene-2025' },
  ];

  getClients(): Client[] { return this.clients; }
  getActiveCount(): number { return this.clients.filter(c => c.status === 'Activo').length; }
  deleteClient(email: string): void { this.clients = this.clients.filter(c => c.email !== email); }
  suspendClient(email: string): void {
    const c = this.clients.find(c => c.email === email);
    if (c) c.status = c.status === 'Activo' ? 'Suspendido' : 'Activo';
  }
}
