import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ProductsComponent } from './products/products.component';
import { ViewComponent } from './view/view.component';

export const routes: Routes = [
    {path:"",component:LoginComponent,title:'Login'},
    {path:"products",component:ProductsComponent,title:'products'},
    {path:"view/product/:id",component:ViewComponent,title:'Product details'},
];
