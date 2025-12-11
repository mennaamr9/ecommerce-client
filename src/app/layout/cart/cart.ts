import { Component, OnInit } from '@angular/core';
import { ICartItem } from '../../core/models/cart.model';
import { CartService } from '../../core/services/cart.service';
import { enviroment } from '../../../enviroments/enviroment';
import { RouterLink } from '@angular/router';
import { Order } from '../order/order';

@Component({
  selector: 'app-cart',
  imports: [RouterLink , Order],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {


  cartItems !:ICartItem[];
  totalPrice: number = 0;
  staticURL = enviroment.staticFilesURL;

  constructor(private _cartService:CartService) {}

  ngOnInit(): void {
    this._cartService.getUserCart().subscribe({
      next: (res) => {
        console.log("CART DATA:", res);
        this.cartItems = res.cart.cartItem;   
        this.totalPrice = res.cart.totalPrice; 
      },
      error: (err) => console.log(err)
    });    
  }

  updateQtyLocal(item: ICartItem, newQty: number) {
  if (newQty < 1) return;
  item.quantity = newQty;

  // Recalculate total price
  this.totalPrice = this.cartItems.reduce(
    (sum, item) => sum + (item.quantity * item.price),
    0
  );
}

removeItem(item:ICartItem){
  this._cartService.removeItemFromCart(item._id).subscribe({
    next:(res)=>{
      this.cartItems = res.cart.cartItem;
      this.totalPrice = res.cart.totalPrice
    },
    error:(err)=>{
      console.log(err)
    }
  })
};

checkOut(){
  
}

}
