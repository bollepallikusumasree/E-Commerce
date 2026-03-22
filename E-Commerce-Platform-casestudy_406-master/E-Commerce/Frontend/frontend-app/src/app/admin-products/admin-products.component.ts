import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-admin-products',
  templateUrl: './admin-products.component.html'
})
export class AdminProductsComponent implements OnInit {

  products:any[]=[];
  form:any={};

  constructor(private api:ApiService){}

  ngOnInit(){
    this.load();
  }

  load(){
    this.api.getProducts().subscribe((r:any)=>this.products=r);
  }

  save(){
    if(!this.form.name || !this.form.price ||
        !this.form.category || !this.form.stock){
      alert("All fields required");
      return;
    }

    if(this.form.id)
      this.api.updateProduct(this.form.id,this.form)
      .subscribe(()=>this.load());
    else
      this.api.createProduct(this.form)
      .subscribe(()=>this.load());

    this.form={};
  }

  edit(p:any){
    this.form = {...p};
  }

  delete(id:any){
    if(confirm("Delete this product?"))
    this.api.deleteProduct(id).subscribe(()=>this.load());
  }
}
