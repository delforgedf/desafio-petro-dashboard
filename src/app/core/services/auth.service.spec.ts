import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  const router = { navigate: jasmine.createSpy('navigate') };

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [{ provide: Router, useValue: router }]
    });
    service = TestBed.inject(AuthService);
  });

  it('autentica usando as credenciais do environment', () => {
    expect(service.login('admin@petro.local', 'admin123')).toBeTrue();
    expect(service.isAuthenticated()).toBeTrue();
  });

  it('recusa credenciais incorretas', () => {
    expect(service.login('admin@petro.local', 'incorreta')).toBeFalse();
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('remove a sessão ao sair', () => {
    service.login('admin@petro.local', 'admin123');
    service.logout();

    expect(service.isAuthenticated()).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });
});

