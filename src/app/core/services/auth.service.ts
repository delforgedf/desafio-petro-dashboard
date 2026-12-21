import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly chaveSessao = 'petro-dashboard-auth';

  constructor(private readonly router: Router) {}

  login(usuario: string, senha: string): boolean {
    const credenciais = environment.demoCredentials;
    const autenticado = usuario === credenciais.username && senha === credenciais.password;

    if (autenticado) {
      sessionStorage.setItem(this.chaveSessao, 'true');
    }

    return autenticado;
  }

  isAuthenticated(): boolean {
    return sessionStorage.getItem(this.chaveSessao) === 'true';
  }

  logout(): void {
    sessionStorage.removeItem(this.chaveSessao);
    void this.router.navigate(['/login']);
  }
}

