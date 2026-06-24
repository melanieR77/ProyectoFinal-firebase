import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="flex h-screen overflow-hidden bg-gray-50">

      <!-- Sidebar -->
      <aside [class]="sidebarOpen() ? 'flex' : 'hidden lg:flex'"
             class="flex-col w-64 bg-gray-50 border-r border-gray-200 fixed lg:relative h-full z-40">

        <!-- Header -->
        <div class="px-6 pt-7 pb-5 border-b border-gray-200">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-slate-700 flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
              </svg>
            </div>
            <div class="flex flex-col leading-tight">
              <span class="font-bold text-slate-800 text-base tracking-tight">Portal Wallet</span>
              <span class="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Admin</span>
            </div>
          </div>
        </div>

        <!-- Nav -->
        <nav class="flex-1 px-3 py-4 overflow-y-auto flex flex-col gap-0.5">
          <a *ngFor="let item of navItems" [routerLink]="item.route" routerLinkActive="bg-slate-200 text-slate-700 font-semibold"
             (click)="sidebarOpen.set(false)"
             class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-700 font-medium text-sm transition-all">
            <span class="text-xl" [innerHTML]="item.icon"></span>
            <span>{{ item.label }}</span>
          </a>
        </nav>

        <!-- Footer -->
        <div class="px-3 pb-5 pt-3 border-t border-gray-200">
          <a routerLink="/perfil" (click)="sidebarOpen.set(false)"
             class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 hover:bg-slate-100 font-medium text-sm transition-all mb-1">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
            <span>Mi Perfil</span>
          </a>
          <a routerLink="/login" (click)="sidebarOpen.set(false)"
             class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-500 hover:bg-red-50 font-semibold text-sm transition-all">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
            <span>Cerrar sesión</span>
          </a>
        </div>
      </aside>

      <!-- Overlay mobile -->
      <div *ngIf="sidebarOpen()" (click)="sidebarOpen.set(false)"
           class="fixed inset-0 bg-black/30 z-30 lg:hidden"></div>

      <!-- Main content -->
      <div class="flex-1 flex flex-col overflow-hidden">
        <!-- Top bar -->
        <header class="bg-white border-b border-gray-100 sticky top-0 z-20 flex items-center justify-between px-4 h-14">
          <button (click)="toggleSidebar()" class="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
          <div class="flex items-center gap-2.5 ml-auto">
            <button class="relative p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
              </svg>
              <span class="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
            </button>
            <a routerLink="/perfil" class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-full bg-gradient-to-br from-orange-300 to-orange-600 flex items-center justify-center text-white font-bold text-xs">
                MR
              </div>
              <span class="hidden sm:block text-sm font-medium text-gray-700">Melanie R.</span>
            </a>
          </div>
        </header>

        <!-- Page content -->
        <main class="flex-1 overflow-y-auto">
          <router-outlet />
        </main>
      </div>
    </div>
  `
})
export class MainLayoutComponent {
  sidebarOpen = signal(false);

  toggleSidebar() { this.sidebarOpen.set(!this.sidebarOpen()); }

  navItems = [
    { label: 'Dashboard',        route: '/dashboard',       icon: '&#xe21d;' },
    { label: 'Clientes (Tabla)', route: '/clientes',        icon: '&#xe0d5;' },
    { label: 'Panel Clientes',   route: '/clientes-panel',  icon: '&#xe2b2;' },
  ];
}
