import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Customer {
  name: string;
  imageProfile: string;
  email: string;
  phone: string;
  location: string;
  balance: number;
  status: 'Activo' | 'Disponible' | 'Inactivo';
  rating: number; // 0 a 5
}

@Component({
  selector: 'app-clients-cards',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './clients-cards.component.html',
})
export class ClientsCardsComponent {
 
  customers: Customer[] = [
    {
      name: 'Carla Rodríguez',
      imageProfile: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9ZcX4waP4cgqJhTiTga7Z2sXlRuQifaHWglfwqARYn1TuZ8zjRqMf8OAI&s=10',
      email: 'carla.rodriguez@email.com',
      phone: '+504 9988-1122',
      location: 'Tegucigalpa, HN',
      balance: 1450.00,
      status: 'Activo',
      rating: 5
    },
    {
      name: 'Mateo Fernández',
      imageProfile: 'https://i.pravatar.cc/150?img=12',
      email: 'mateo.fernandez@email.com',
      phone: '+504 9911-3344',
      location: 'San Pedro Sula, HN',
      balance: 0,
      status: 'Disponible',
      rating: 4
    },
    {
      name: 'Sophia Lee',
      imageProfile: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyqOBFk0NtjSNHMJ2u_-j9EXdV75pTHgPTx_FOI9CHlw&s=10',
      email: 'sophia.lee@email.com',
      phone: '+1 305-555-0199',
      location: 'Miami, USA',
      balance: 2300.75,
      status: 'Activo',
      rating: 5
    },
    {
      name: 'Diego Martínez',
      imageProfile: 'https://st.depositphotos.com/1743476/1276/i/450/depositphotos_12765264-stock-photo-smiling-business-man.jpg',
      email: 'diego.martinez@email.com',
      phone: '+504 9922-5566',
      location: 'Tegucigalpa, HN',
      balance: 0,
      status: 'Disponible',
      rating: 3
    },
    {
      name: 'Hannah Cohen',
      imageProfile: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4CfmebwU6BnlrMdDATaHe5LDCM-Q6c9JayHuv6IjsPQ&s=10',
      email: 'hannah.cohen@email.com',
      phone: '+1 212-555-0143',
      location: 'New York, USA',
      balance: 0,
      status: 'Inactivo',
      rating: 2
    },
    {
      name: 'Kwame Mensah',
      imageProfile: 'https://i.pravatar.cc/150?img=16',
      email: 'kwame.mensah@email.com',
      phone: '+1 416-555-0187',
      location: 'Toronto, CA',
      balance: 875.20,
      status: 'Activo',
      rating: 4
    },
    {
      name: 'Valentina Ríos',
      imageProfile: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBP5ytzaxOE_NBah_3XMLnMOUDpQhPD9ACKAes5TDrow&s=10',
      email: 'valentina.rios@email.com',
      phone: '+57 300-555-0122',
      location: 'Bogotá, CO',
      balance: 0,
      status: 'Disponible',
      rating: 5
    },
    {
      name: "Liam O'Connor",
      imageProfile: 'https://i.pravatar.cc/150?img=18',
      email: 'liam.oconnor@email.com',
      phone: '+353 87-555-0166',
      location: 'Dublin, IE',
      balance: 540.00,
      status: 'Activo',
      rating: 3
    },
    {
      name: 'Yuki Tanaka',
      imageProfile: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGHX6deEPieo7tB7heozfrSlhq7p7bPUA2bkJaYPq9VWb4DIaCWqkeoJ0&s=10',
      email: 'yuki.tanaka@email.com',
      phone: '+81 90-5555-0134',
      location: 'Tokyo, JP',
      balance: 0,
      status: 'Disponible',
      rating: 4
    }
  ];

  // Bandera para poder demostrar visualmente la cláusula @empty (Criterio #2)
  showEmptyState = false;

  readonly starIndexes = [0, 1, 2, 3, 4];

  toggleEmptyState(): void {
    this.showEmptyState = !this.showEmptyState;
  }

  get visibleCustomers(): Customer[] {
    return this.showEmptyState ? [] : this.customers;
  }

  statusBadgeClasses(status: Customer['status']): string {
    switch (status) {
      case 'Disponible':
        return 'bg-green-100 text-green-700';
      case 'Activo':
        return 'bg-blue-100 text-blue-700';
      case 'Inactivo':
        return 'bg-gray-100 text-gray-500';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  }
}
