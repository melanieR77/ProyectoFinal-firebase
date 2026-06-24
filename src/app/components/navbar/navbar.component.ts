import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  menuOpen = signal(false);
  toggleMenu() { this.menuOpen.update(v => !v); }

  navItems = [
    { label: 'Dashboard', icon: 'ti-layout-dashboard', active: true },
    { label: 'Clientes',  icon: 'ti-users',            active: false },
    { label: 'Reportes',  icon: 'ti-chart-bar',        active: false },
    { label: 'Configuración', icon: 'ti-settings',     active: false },
  ];
}
