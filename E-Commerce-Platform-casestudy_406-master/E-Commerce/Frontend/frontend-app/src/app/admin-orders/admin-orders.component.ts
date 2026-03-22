import { Component,OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
 selector:'app-admin-orders',
 templateUrl:'./admin-orders.component.html'
})
export class AdminOrdersComponent implements OnInit{

 orders:any[]=[];

 constructor(private api:ApiService){}

 ngOnInit(){
  this.api.getAllOrders()
  .subscribe((res:any)=>this.orders=res);
 }
}
