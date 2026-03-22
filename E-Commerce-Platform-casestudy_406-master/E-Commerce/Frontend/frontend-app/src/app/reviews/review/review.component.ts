import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
 selector: 'app-review',
 templateUrl: './review.component.html'
})
export class ReviewComponent implements OnChanges {

 @Input() productId:any;

 reviews:any[]=[];
 rating:number=5;
 comment:string='';
 editId:any=null;
 avg:number=0;

 constructor(private api:ApiService){}

 /* RUN WHEN productId ARRIVES */
 ngOnChanges(changes:SimpleChanges){

   if(changes['productId'] && this.productId){
     this.load();
   }

 }

 load(){

   this.api.getReviews(this.productId)
   .subscribe((r:any[])=>{

     this.reviews=r;

     if(r.length>0){

       const sum=r.reduce(
         (s:number,i:any)=>s+i.rating,
         0
       );

       this.avg=parseFloat(
         (sum/r.length).toFixed(2)
       );

     }
     else{
       this.avg=0;
     }

   });

 }

 edit(r:any){
   this.editId=r.id;
   this.rating=r.rating;
   this.comment=r.comment;
 }

 delete(id:any){
   this.api.deleteReview(id)
   .subscribe(()=>this.load());
 }

 submit(){

   if(this.editId){
     this.api.updateReview(this.editId,{
       rating:this.rating,
       comment:this.comment
     }).subscribe(()=>{
       this.editId=null;
       this.comment='';
       this.load();
     });
   }
   else{
     this.api.addReview({
       productId:this.productId,
       rating:this.rating,
       comment:this.comment
     }).subscribe(()=>{
       this.comment='';
       this.load();
     });
   }

 }

}
