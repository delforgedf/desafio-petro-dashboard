import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  erro = '';
  enviando = false;

  readonly formulario = this.formBuilder.group({
    usuario: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6)]]
  });

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  entrar(): void {
    this.erro = '';

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.enviando = true;
    const { usuario, senha } = this.formulario.value;

    if (this.authService.login(usuario ?? '', senha ?? '')) {
      void this.router.navigate(['/admin']);
      return;
    }

    this.enviando = false;
    this.erro = 'Usuário ou senha inválidos.';
  }
}

