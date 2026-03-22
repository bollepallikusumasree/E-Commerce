import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProductListComponent } from './products/product-list/product-list.component';
import { LoginComponent } from './auth/login/login.component';
import { HttpClientModule } from '@angular/common/http';
import { CartComponent } from './cart/cart.component';
import { WishlistComponent } from './wishlist/wishlist.component';
import { OrdersComponent } from './orders/orders.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { TokenInterceptor } from './interceptors/token.interceptor';
import { ProductDetailsComponent } from './products/product-details/product-details.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { HeaderComponent } from './shared/header/header.component';
import { RegisterComponent } from './auth/register/register.component';
import { ReviewComponent } from './reviews/review/review.component';
import { AdminProductsComponent } from './admin-products/admin-products.component';
import { FormsModule } from '@angular/forms';
import { ProfileComponent } from './profile/profile.component';
import { ConfirmComponent } from './confirm/confirm.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { FooterComponent } from './footer/footer.component';
import { OrderDetailsComponent } from './order-details/order-details.component';
import { AdminOrdersComponent } from './admin-orders/admin-orders.component';

@NgModule({
  declarations: [
    AppComponent,
    ProductListComponent,
    LoginComponent,
    CartComponent,
    WishlistComponent,
    OrdersComponent,
    ProductDetailsComponent,
    CheckoutComponent,
    HeaderComponent,
    RegisterComponent,
    ReviewComponent,
    AdminProductsComponent,
    ProfileComponent,
    ConfirmComponent,
    ChangePasswordComponent,
    FooterComponent,
    OrderDetailsComponent,
    AdminOrdersComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: TokenInterceptor, multi: true }],
  bootstrap: [AppComponent]
})
export class AppModule { }
