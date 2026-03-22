import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {

  baseUrl = "http://localhost:5000/api/";

  constructor(private http: HttpClient) {}

  /* AUTH */
  login(data:any){
    return this.http.post(this.baseUrl + "auth/login", data,{responseType:'json'});
  }

  logout(){
    return this.http.post(
      this.baseUrl+"auth/logout",
      {},
      {responseType:'json'}
    );
  }

  register(data:any){
    return this.http.post(this.baseUrl + "auth/register", data,{responseType:'json'});
  }

  /* REVIEWS */
  getReviews(productId:any){
    return this.http.get<any[]>(this.baseUrl + "reviews/product/" + productId);
  }

  addReview(data:any){
    return this.http.post(this.baseUrl + "reviews", data,{responseType:'json'});
  }

  updateReview(id:any,data:any){
    return this.http.put(this.baseUrl+"reviews/"+id,data,{responseType:'json'});
  }

  deleteReview(id:any){
    return this.http.delete(this.baseUrl+"reviews/"+id,{responseType:'json'});
  }

  /* PRODUCTS */
  getProducts(params?:any){
    return this.http.get<any[]>(
      this.baseUrl + "products",
      {params}
    );
  }

  getProduct(id:any){
    return this.http.get(this.baseUrl+"products/"+id);
  }

  createProduct(data:any){
    return this.http.post(this.baseUrl + "products", data,{responseType:'json'});
  }

  updateProduct(id:any,data:any){
    return this.http.put(this.baseUrl + "products/"+id, data,{responseType:'json'});
  }

  deleteProduct(id:any){
    return this.http.delete(this.baseUrl + "products/"+id,{responseType:'json'});
  }

  /* CART */
  getCart(){
    return this.http.get<any[]>(this.baseUrl + "cart");
  }

  addToCart(data:any){
    return this.http.post(this.baseUrl + "cart", data,{responseType:'json'});
  }

  updateCart(id:any,data:any){
    return this.http.put(this.baseUrl + "cart/" + id, data,{responseType:'json'});
  }

  removeCart(id:any){
    return this.http.delete(this.baseUrl+"cart/"+id,{responseType:'json'});
  }

  /* WISHLIST */
  getWishlist(){
    return this.http.get<any[]>(
      this.baseUrl + "wishlist"
    );
  }

  addToWishlist(data:any){
    return this.http.post(this.baseUrl + "wishlist", data,{responseType:'json'});
  }

  removeWishlist(id:any){
    return this.http.delete(this.baseUrl+"wishlist/"+id,{responseType:'json'});
  }

  /* ORDERS */
  placeOrder(data:any){
    return this.http.post(this.baseUrl + "orders", data,{responseType:'json'});
  }

  getOrders(){
    return this.http.get<any[]>(
      this.baseUrl + "orders"
    );
  }

  getOrder(id:any){
    return this.http.get<any>(
      this.baseUrl+"orders/"+id
    );
  }

  getAllOrders(){
    return this.http.get<any[]>(
      this.baseUrl+"orders/admin/all"
    );
  }

  cancelOrder(id:any){
    return this.http.put(this.baseUrl+"orders/cancel/"+id,{},{
      responseType:'json'
    });
  }

  /* PROFILE */
  getProfile(){
    return this.http.get(this.baseUrl + "users/profile",{responseType:'json'});
  }

  updateProfile(data:any){
    return this.http.put(this.baseUrl + "users/profile", data,{responseType:'json'});
  }

  changePassword(data:any){
    return this.http.put(this.baseUrl+"users/change-password",data,{responseType:'json'});
  }

}
