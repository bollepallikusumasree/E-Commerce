import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html'
})
export class ChangePasswordComponent {

  currentPassword='';
  newPassword='';

  constructor(private api:ApiService){}

  change(){

    if(!this.currentPassword || !this.newPassword){
      alert("All fields required");
      return;
    }

    this.api.changePassword({
      currentPassword:this.currentPassword,
      newPassword:this.newPassword
    }).subscribe(()=>{
      alert("Password Changed");
      this.currentPassword='';
      this.newPassword='';
    });
  }
}
