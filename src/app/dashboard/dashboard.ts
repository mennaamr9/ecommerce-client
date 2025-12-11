import { Component, OnInit } from '@angular/core';
import {  RouterOutlet } from '@angular/router';
import { Header } from '../shared/header/header';
import { IproductsResponse } from '../core/models/product.model';
import { enviroment } from '../../enviroments/enviroment';
import { Product } from '../core/services/product';
// import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet , Header],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard   {
   
  // name = ' ';
  // constructor(private _auth:AuthService, private _router:Router){}

  // ngOnInit(): void {
  //      this._auth.getUserData().subscribe((data)=>{
  //     if(data){
  //       this.name = data.name;
  //       console.log(this.name);
  //     }else{
  //      this._router.navigate(['/home'])
  //       this.name ='';
  //     }
  //   })
  // }

  // logOut(){
  //    this._auth.logOut();
  // }

}
