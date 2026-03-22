import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  error="";

  form = this.fb.group({
    email:['',[Validators.required,Validators.email]],
    password:['',[Validators.required,Validators.minLength(6)]]
  });

  constructor(private fb:FormBuilder,private api:ApiService,private router:Router){}

  login(){

    if(this.form.invalid) return;

    this.api.login(this.form.value).subscribe({
      next:(res:any)=>{
        localStorage.setItem("token",res.token);
        localStorage.setItem("refresh",res.refreshToken);
        this.router.navigate(['/']);
      },
      error:()=>this.error="Invalid Login"
    });
  }
}
