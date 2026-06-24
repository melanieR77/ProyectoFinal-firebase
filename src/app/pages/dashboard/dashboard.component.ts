import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface MetricCard {
  label: string; value: string; sub: string;
  icon: string; iconBg: string; iconColor: string; badge?: string;
}
export interface Client {
  name: string; email: string; initials: string;
  avatarColor: string; status: 'active' | 'pending'; balance: string;
}
export interface Transaction {
  date: string; type: 'deposit' | 'withdrawal' | 'transfer';
  toName: string; toEmail: string; amount: string; status: 'completed' | 'pending';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {
  currentPage = signal(1);
  totalPages = [1, 2, 3, 4];

  metrics: MetricCard[] = [
    { label: 'Clientes registrados', value: '27', sub: 'Total en el sistema', icon: 'ti-users', iconBg: 'bg-teal-50', iconColor: 'text-teal-700' },
    { label: 'Saldo total de Clientes', value: 'L. 8,760', sub: 'Fondos acumulados', icon: 'ti-wallet', iconBg: 'bg-blue-50', iconColor: 'text-blue-700' },
    { label: 'Volumen de Transacciones (24h)', value: 'L. 3,290', sub: 'Últimas 24 horas', icon: 'ti-arrows-exchange', iconBg: 'bg-amber-50', iconColor: 'text-amber-700', badge: 'USD' },
  ];

  clients: Client[] = [
    { name: 'Jenna Sullivan',  email: 'user@mail.com',   initials: 'JS', avatarColor: 'bg-orange-500',  status: 'active',  balance: 'L. 1,120' },
    { name: 'Marco Rivas',     email: 'marco@mail.com',  initials: 'MR', avatarColor: 'bg-blue-600',    status: 'active',  balance: 'L. 950'   },
    { name: 'Ana Leticia P.',  email: 'ana@mail.com',    initials: 'AL', avatarColor: 'bg-amber-600',   status: 'pending', balance: 'L. 500'   },
    { name: 'Kevin López',     email: 'kevin@mail.com',  initials: 'KL', avatarColor: 'bg-violet-600',  status: 'pending', balance: 'L. 720'   },
    { name: 'Sara Medina',     email: 'sara@mail.com',   initials: 'SM', avatarColor: 'bg-pink-600',    status: 'pending', balance: 'L. 480'   },
  ];

  transactions: Transaction[] = [
    { date: '12/12/2023', type: 'deposit',    toName: 'Jenna Sullivan',   toEmail: 'user@mail.com',       amount: 'L. 1,120', status: 'completed' },
    { date: '12/12/2023', type: 'withdrawal', toName: 'Jenna Sullivan',   toEmail: 'user@mail.com',       amount: 'L. 350',   status: 'completed' },
    { date: '12/12/2023', type: 'deposit',    toName: 'Client Account',   toEmail: 'customer@wallet.com', amount: 'L. 2,100', status: 'completed' },
    { date: '12/12/2023', type: 'transfer',   toName: 'External Account', toEmail: 'bank@other.com',      amount: 'L. 500',   status: 'pending'   },
    { date: '12/12/2023', type: 'withdrawal', toName: 'Internal Transfer',toEmail: 'admin@wallet.com',    amount: 'L. 150',   status: 'pending'   },
  ];

  typeLabel(t: string): string { return ({deposit:'Depósito',withdrawal:'Retiro',transfer:'Transfer'} as any)[t]; }
  typeIcon(t: string): string { return ({deposit:'ti-arrow-down-circle',withdrawal:'ti-arrow-up-circle',transfer:'ti-arrows-exchange'} as any)[t]; }
  typeClass(t: string): string { return ({deposit:'text-green-600',withdrawal:'text-red-500',transfer:'text-blue-500'} as any)[t]; }
  setPage(p: number) { this.currentPage.set(p); }
}
