import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { SideMenuComponent } from './side-menu.component';

describe('SideMenuComponent', () => {
  let fixture: ComponentFixture<SideMenuComponent>;
  let component: SideMenuComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SideMenuComponent],
      imports: [RouterModule.forRoot([])],
      providers: [{ provide: AuthService, useValue: { logout: jasmine.createSpy('logout') } }]
    }).compileComponents();
    fixture = TestBed.createComponent(SideMenuComponent);
    component = fixture.componentInstance;
  });

  it('alterna o menu para o modo sanduíche', () => {
    expect(component.menuAberto).toBeFalse();

    component.alternarMenu();
    expect(component.menuAberto).toBeTrue();

    component.alternarMenu();
    expect(component.menuAberto).toBeFalse();
  });

  it('fecha o drawer quando solicitado', () => {
    component.alternarMenu();

    component.fecharMenu();

    expect(component.menuAberto).toBeFalse();
  });
});

