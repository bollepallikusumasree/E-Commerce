import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {

  cart:any[]=[];
  total=0;

  constructor(private api:ApiService){}

  ngOnInit(){
    this.load();
  }

  load(){
    this.api.getCart().subscribe({
      next: (res:any)=>{
        this.cart=res;
        this.total=this.cart.reduce((s,i)=>s+i.qty*i.Product.price,0);
      },
      error: ()=>{
        alert("Failed to load cart items.");
      }
    });
  }

  update(c:any){
    this.api.updateCart(c.id,{qty:c.qty}).subscribe({
      next: ()=>{
        alert("Cart updated successfully!");
        this.load();
      },
      error: ()=>{
        alert("Failed to update cart item.");
      }
    });
  }

  remove(id:any){
    if(confirm("Are you sure you want to remove this item?")){
      this.api.removeCart(id).subscribe({
        next: ()=>{
          alert("Item removed from cart.");
          this.load();
        },
        error: ()=>{
          alert("Failed to remove item.");
        }
      });
    }
  }
}
