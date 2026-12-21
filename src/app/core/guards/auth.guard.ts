import { Injectable } from '@angular/core';
import { CanActivate, CanLoad, Route, Router, UrlSegment, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate, CanLoad {
  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  canActivate(): boolean | UrlTree {
    return this.authService.isAuthenticated() ? true : this.router.createUrlTree(['/login']);
  }

  canLoad(_route: Route, _segments: UrlSegment[]): boolean | UrlTree {
    return this.authService.isAuthenticated() ? true : this.router.createUrlTree(['/login']);
  }
}

