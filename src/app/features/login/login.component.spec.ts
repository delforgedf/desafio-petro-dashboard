import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  const router = { navigate: jasmine.createSpy('navigate') };
  const authService = { login: jasmine.createSpy('login').and.returnValue(true) };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoginComponent],
      imports: [ReactiveFormsModule],
      providers: [
        { provide: Router, useValue: router },
        { provide: AuthService, useValue: authService }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
  });

  it('não envia formulário inválido', () => {
    component.entrar();
    expect(authService.login).not.toHaveBeenCalled();
  });

  it('navega para o admin após autenticação', () => {
    component.formulario.setValue({ usuario: 'admin@petro.local', senha: 'admin123' });
    component.entrar();
    expect(router.navigate).toHaveBeenCalledWith(['/admin']);
  });
});

