import { Component } from '@angular/core';
import { FormBuilder,Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html'
})
export class RegisterComponent {

  error="";

  form=this.fb.group({
    name:['',Validators.required],
    email:['',[Validators.required,Validators.email]],
    password:['',[Validators.required,Validators.minLength(6)]],
    phone:[''],
    address:['']
  });

  constructor(private fb:FormBuilder, private api:ApiService, private router:Router){}

  register(){

    if(this.form.invalid) return;

    this.api.register(this.form.value).subscribe({
      next:()=>{
        alert("Registered");
        this.router.navigate(['/login']);
      },
      error:()=>this.error="Registration Failed"
    });
  }
}
