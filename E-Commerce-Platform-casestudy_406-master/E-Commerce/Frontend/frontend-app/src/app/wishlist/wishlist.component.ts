import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html'
})
export class WishlistComponent implements OnInit {

  items:any[]=[];

  constructor(private api:ApiService){}

  ngOnInit(){this.load();}

  load(){
    this.api.getWishlist().subscribe((res:any)=>this.items=res);
  }

  remove(id:any){
    this.api.removeWishlist(id).subscribe({
      next:()=>this.load(),
      error:()=>alert("Failed to remove item.")
    });
  }

  move(w:any){
    this.api.addToCart({
      productId:w.productId,
      qty:1
    }).subscribe(()=>{
      this.remove(w.id);
    });
  }
}
