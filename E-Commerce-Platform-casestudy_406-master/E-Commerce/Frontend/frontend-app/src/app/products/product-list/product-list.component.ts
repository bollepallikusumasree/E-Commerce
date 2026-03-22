import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {

  products:any[]=[];
  search:string='';
  category:string='';
  page:number=1;
  minPrice:any='';
  maxPrice:any='';

  constructor(private api:ApiService, private route:ActivatedRoute){}

  ngOnInit(){
    this.route.queryParams
    .subscribe(p=>{
      if(p['search'])
        this.search=p['search'];
      this.load();
    });

  }

  next(){
    this.page++;
    this.load();
  }

  prev(){
    if(this.page>1){
      this.page--;
      this.load();
    }
  }

  load(){
    this.api.getProducts({
      search:this.search,
      category:this.category,
      page:this.page,
      limit:5,
      minprice:this.minPrice,
      maxPrice:this.maxPrice
    }).subscribe((res:any)=>{
      this.products=res;
    });
  }
}
