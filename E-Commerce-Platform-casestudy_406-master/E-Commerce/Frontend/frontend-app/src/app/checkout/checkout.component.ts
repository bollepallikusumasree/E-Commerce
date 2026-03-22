import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements OnInit {

  cart:any[]=[];
  total:number=0;
  address:string='';
  paymentMethod:string='COD';

  constructor(private api:ApiService, private router:Router){}

  ngOnInit(){

    this.api.getCart()
    .subscribe({

      next:(res:any)=>{

        this.cart = res;

        this.total = this.cart.reduce(
          (sum:number,i:any)=>
            sum + (i.qty * i.Product.price),
          0
        );

      },

      error:()=>alert("Cart load failed")

    });

  }

  placeOrder(){

    if(!this.address || this.address.length<5){
      alert("Valid Shipping Address Required");
      return;
    }

    this.api.placeOrder({
      total:this.total,
      address:this.address,
      paymentMethod:this.paymentMethod
    }).subscribe({
      next:()=>{
        this.router.navigate(['/confirm']);
      },
      error:()=>{
        alert("Payment Failed");
      }
    });
  }
}
