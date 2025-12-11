import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Iproduct } from '../../core/models/product.model';
import { enviroment } from '../../../enviroments/enviroment';
import { Product } from '../../core/services/product';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  products!:Iproduct[];

  staticURL = enviroment.staticFilesURL;
  constructor(private _product:Product){}
  ngOnInit(): void {
    this._product.getAllProducts().subscribe({
      next:res=>{
        this.products = res.data;
      }
    })
  }

}
