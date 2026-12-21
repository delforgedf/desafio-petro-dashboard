import { ChangeDetectionStrategy, Component, HostListener } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-side-menu',
  template: `
    <aside class="side-menu" [class.open]="menuAberto" aria-label="Menu principal">
      <button class="menu-toggle mobile-menu-trigger" type="button" (click)="alternarMenu()" [attr.aria-expanded]="menuAberto" aria-controls="admin-navigation" aria-label="Abrir menu">
        <i class="pi pi-bars" aria-hidden="true"></i>
      </button>
      <button class="menu-backdrop" *ngIf="menuAberto" type="button" (click)="fecharMenu()" aria-label="Fechar menu"></button>
      <div class="drawer-panel">
        <div class="menu-top">
          <div class="brand"><span class="brand-mark">P</span><span>Petro Dashboard</span></div>
          <button class="menu-toggle" *ngIf="menuAberto" type="button" (click)="alternarMenu()" [attr.aria-expanded]="menuAberto" aria-controls="admin-navigation" aria-label="Fechar menu">
            <i class="pi" [class.pi-bars]="!menuAberto" [class.pi-times]="menuAberto" aria-hidden="true"></i>
          </button>
        </div>
        <nav id="admin-navigation">
          <a routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" (click)="fecharMenu()">
            <i class="pi pi-chart-bar" aria-hidden="true"></i> Dashboard
          </a>
        </nav>
        <button class="logout" type="button" (click)="sair()" aria-label="Sair da conta">
          <i class="pi pi-sign-out" aria-hidden="true"></i> Sair
        </button>
      </div>
    </aside>
  `,
  styleUrls: ['./side-menu.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SideMenuComponent {
  menuAberto = false;

  constructor(private readonly authService: AuthService) {}

  alternarMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  fecharMenu(): void {
    this.menuAberto = false;
  }

  @HostListener('document:keydown.escape')
  fecharComEscape(): void {
    this.fecharMenu();
  }

  sair(): void {
    this.authService.logout();
  }
}

