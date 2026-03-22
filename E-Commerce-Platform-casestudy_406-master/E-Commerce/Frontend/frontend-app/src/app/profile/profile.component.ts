import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html'
})
export class ProfileComponent implements OnInit {

  user:any={};

  constructor(private api:ApiService){}

  ngOnInit(){
    this.api.getProfile().subscribe((u:any)=>this.user=u);
  }

  save(){
    if(!this.user.name || !this.user.phone || !this.user.address){
      alert("All fields required");
      return;
    }

    this.api.updateProfile(this.user)
    .subscribe(()=>alert("Updated"));
  }
}
