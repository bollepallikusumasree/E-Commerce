import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html'
})
export class HeaderComponent {

  search="";

  constructor(private router:Router,private api:ApiService){}

  go(){
    this.router.navigate([''],{queryParams:{search:this.search}});
  }

  logout(){
    this.api.logout().subscribe(()=>{
      localStorage.removeItem('token');
      localStorage.removeItem('refresh');
      this.router.navigate(['/login']);
    });

  }
}
