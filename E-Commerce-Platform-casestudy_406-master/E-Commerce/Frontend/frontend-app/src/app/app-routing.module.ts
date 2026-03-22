import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductListComponent } from './products/product-list/product-list.component';
import { LoginComponent } from './auth/login/login.component';
import { CartComponent } from './cart/cart.component';
import { WishlistComponent } from './wishlist/wishlist.component';
import { OrdersComponent } from './orders/orders.component';
import { ProductDetailsComponent } from './products/product-details/product-details.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { AuthGuard } from './guards/auth.guard';
import { RegisterComponent } from './auth/register/register.component';
import { AdminProductsComponent } from './admin-products/admin-products.component';
import { AdminGuard } from './guards/admin.guard';
import { ProfileComponent } from './profile/profile.component';
import { ConfirmComponent } from './confirm/confirm.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { OrderDetailsComponent } from './order-details/order-details.component';
import { AdminOrdersComponent } from './admin-orders/admin-orders.component';

const routes: Routes = [
  { path: '', component: ProductListComponent },
  { path: 'login', component: LoginComponent },
  { path:'cart', component:CartComponent, canActivate:[AuthGuard] },
  { path:'wishlist', component:WishlistComponent, canActivate:[AuthGuard] },
  { path:'orders', component:OrdersComponent, canActivate:[AuthGuard] },
  { path:'product/:id', component:ProductDetailsComponent },
  { path:'checkout', component:CheckoutComponent, canActivate:[AuthGuard] },
  { path:'register', component:RegisterComponent },
  { path:'admin/products', component:AdminProductsComponent, canActivate:[AdminGuard] },
  { path:'profile', component:ProfileComponent, canActivate:[AuthGuard] },
  { path:'confirm',component:ConfirmComponent },
  { path:'change-password', component:ChangePasswordComponent },
  { path:'order/:id', component:OrderDetailsComponent, canActivate:[AuthGuard] },
  { path:'admin/orders', component:AdminOrdersComponent, canActivate:[AdminGuard] },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
