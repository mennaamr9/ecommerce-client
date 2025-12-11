import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../core/models/product.model';
import { enviroment } from '../../../enviroments/enviroment';
import { Product } from '../../core/services/product';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products  implements OnInit{

  products!:Iproduct[];
  staticURL = enviroment.staticFilesURL;

  constructor(private _productService:Product){}

  ngOnInit(): void {
    this._productService.getAllProducts().subscribe({
      next:(res)=>{
        this.products = res.data;
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

  deleteProduct(id:string){
     this._productService.deleteProduct(id).subscribe({
      next:(res)=>{
        this.products = this.products.filter(p=> p._id !== id);
        console.log('product deleted' , res);
      },
      error:(err)=>{
        console.log(err)
      }
     })
  }

}
