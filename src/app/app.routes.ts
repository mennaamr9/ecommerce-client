import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home  as LayoutHome} from './layout/home/home';
import { Products as LayoutProducts } from './layout/products/products';
import { Account } from './layout/account/account';
import { Dashboard } from './dashboard/dashboard';
import { Home } from './dashboard/home/home';
import { Products } from './dashboard/products/products';
import { Login } from './login/login';
import { NotFound } from './not-found/not-found';
import { ProductDetails } from './layout/product.details/product.details';
import { Addproduct } from './dashboard/products/addproduct/addproduct';
import { Users } from './dashboard/users/users';
import { Addcategory } from './dashboard/addcategory/addcategory';
import { Adduser } from './dashboard/users/adduser/adduser';
import { Cart } from './layout/cart/cart';
import { Order } from './layout/order/order';
import { DashOrder } from './dashboard/dash-order/dash-order';


export const routes: Routes = [
  {path:"" , component:Layout , children:[
    {path:"", redirectTo:"home" , pathMatch:"full"},
    {path:"home", component:LayoutHome },
    {path:"products", component:LayoutProducts },
    {path:"products/:slug",component:ProductDetails},
    {path:"account", component:Account },
    {path:"cart" , component:Cart},
    {path:"order" , component:Order}

  ]},

   {path:"dashboard" , component:Dashboard , children:[
    {path:"home", component:Home },
    {path:"products", component:Products },
    {path:"addproduct" , component:Addproduct},
    {path:"addcategory" , component:Addcategory},
    {path:"users" , component:Users},
    {path:"adduser" , component:Adduser},
    {path:"dashorder" , component:DashOrder},



  ]},

  {path:"login" , component:Login},
  {
    path:"**" ,component:NotFound
  }
  

];
