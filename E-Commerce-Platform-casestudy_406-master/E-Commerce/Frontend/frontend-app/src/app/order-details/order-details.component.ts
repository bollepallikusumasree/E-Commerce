import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html'
})
export class OrderDetailsComponent implements OnInit{

 order:any;

 constructor(private route:ActivatedRoute,
             private api:ApiService){}

 ngOnInit(){
   const id=this.route.snapshot.params['id'];
   this.api.getOrder(id)
   .subscribe((res:any)=>this.order=res);
 }
}
