import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {

  constructor(private router:Router){}

  canActivate(): boolean {

    const token = localStorage.getItem('token');

    if(!token){
      this.router.navigate(['/login']);
      return false;
    }

    const payload = JSON.parse(atob(token.split('.')[1]));

    if(payload.role !== 'admin'){
      alert("Admin access only");
      this.router.navigate(['/']);
      return false;
    }

    return true;
  }
}
