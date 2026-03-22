import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html'
})
export class OrdersComponent implements OnInit {

  orders:any[]=[];

  constructor(private api:ApiService){}

  ngOnInit(){
    this.load();
  }

  load(){
    this.api.getOrders().subscribe((res:any)=>{
      this.orders = res;
    });
  }

  cancel(id:any){

    if(confirm("Cancel this order?")){

      this.api.cancelOrder(id).subscribe(()=>{

        /* FORCE UI REFRESH */
        this.orders = this.orders.map(o=>{
          if(o.id==id)
            o.status="Cancelled";
          return o;
        });

      });

    }
  }
}
