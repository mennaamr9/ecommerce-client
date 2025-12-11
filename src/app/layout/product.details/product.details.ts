import { Component, OnInit } from '@angular/core';
import { Product } from '../../core/services/product';
import { ActivatedRoute } from '@angular/router';
import { Iproduct } from '../../core/models/product.model';
import { enviroment } from '../../../enviroments/enviroment';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-product.details',
  imports: [],
  templateUrl: './product.details.html',
  styleUrl: './product.details.css',
})
export class ProductDetails implements OnInit {

  constructor(private _prouctService:Product,
    private _activeRoute:ActivatedRoute,
  private _cartService: CartService){}

  quantity: number = 1;
  product!:Iproduct;
  slug!:string | null;
  staticURL = enviroment.staticFilesURL;


 ngOnInit(): void {
  //  this.product= this._activeRoute.snapshot.data['product'].data
  //  console.log(this._activeRoute.snapshot.data['product']);


    this._activeRoute.paramMap.subscribe(params => {
      this.slug = params.get('slug');

      if (this.slug) {
        this.getProductBySlug(this.slug);
      }
    });
  }
  
  
 getProductBySlug(slug:string) {
    this._prouctService.getProductBySlug(slug).subscribe({
      next: (res) => {
        this.product = res.data;
        console.log("PRODUCT LOADED: ", this.product);
      },
      error: (err) => {
        console.log('Error loading product: ', err);
      }
    });
}

  changeQuantity(type: string) {
    if (type === 'minus' && this.quantity > 1) {
      this.quantity--;
    }
    if (type === 'plus' && this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  addProductToCart() {
     this._cartService.addItemToCart(this.product._id ,this.quantity).subscribe({
    next: (res) => {
      console.log("ADDED TO CART: ", res);
    },
    error: (err) => {
      console.log("ERROR ADDING TO CART: ", err);
    }
  });
  }
}
