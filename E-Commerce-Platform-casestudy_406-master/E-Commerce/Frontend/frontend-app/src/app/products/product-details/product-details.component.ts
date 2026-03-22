import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html'
})
export class ProductDetailsComponent implements OnInit {

  product:any;

  constructor(
    private route:ActivatedRoute,
    private api:ApiService
  ){}

  ngOnInit(){
    const id=this.route.snapshot.params['id'];

    this.api.getProduct(id)
    .subscribe((res:any)=>this.product=res);
  }

  addToCart(){
    this.api.addToCart({
      productId:this.product.id,
      qty:1
    }).subscribe(()=>alert("Added to cart"));
  }

  addToWishlist(){
    this.api.addToWishlist({
      productId:this.product.id
    }).subscribe((res:any)=>{
      if(res=="Exists")
        alert("Already in wishlist");
      else
        alert("Wishlisted");
    });
  }
}
