import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, CanActivate } from '@angular/router';
import { HardcodeauthenticationService } from './hardcodeauthentication.service';

@Injectable({ providedIn: 'root' })
export class RouteGuardService implements CanActivate {
  constructor(private router: Router, private auth: HardcodeauthenticationService) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (this.auth.isUserLoggedIn()) {
      return true;
    }
    this.router.navigate(['login']);
    return false;
  }
}
