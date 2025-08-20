import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    MatListModule
  ],
  template: `
    <div class="h-screen flex flex-col">
      <mat-toolbar color="primary" class="flex justify-between">
        <div class="flex items-center">
          <button mat-icon-button (click)="drawer.toggle()">
            <mat-icon>menu</mat-icon>
          </button>
          <span class="ml-2">Carbon-Aware Orchestrator</span>
        </div>
        <button mat-icon-button (click)="themeService.toggleTheme()">
          <mat-icon>{{ (themeService.isDarkTheme$ | async) ? 'light_mode' : 'dark_mode' }}</mat-icon>
        </button>
      </mat-toolbar>

      <mat-drawer-container class="flex-1">
        <mat-drawer #drawer mode="side" opened class="w-64">
          <mat-nav-list>
            <a mat-list-item routerLink="/" routerLinkActive="bg-primary-100">
              <mat-icon matListItemIcon>dashboard</mat-icon>
              <span matListItemTitle>Dashboard</span>
            </a>
            <a mat-list-item routerLink="/jobs" routerLinkActive="bg-primary-100">
              <mat-icon matListItemIcon>work</mat-icon>
              <span matListItemTitle>Jobs</span>
            </a>
            <a mat-list-item routerLink="/settings" routerLinkActive="bg-primary-100">
              <mat-icon matListItemIcon>settings</mat-icon>
              <span matListItemTitle>Paramètres</span>
            </a>
          </mat-nav-list>
        </mat-drawer>

        <mat-drawer-content class="p-6">
          <router-outlet></router-outlet>
        </mat-drawer-content>
      </mat-drawer-container>
    </div>
  `
})
export class AppComponent {
  constructor(public themeService: ThemeService) {}
}
