import { Component, OnInit } from '@angular/core';
import { ICartItem, ICartResponse, IUserCart } from '../../core/models/cart.model';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { enviroment } from '../../../enviroments/enviroment';
import { UserService } from '../../core/services/user.service';
import { IUser } from '../../core/models/user.model';

@Component({
  selector: 'app-order',
  imports: [CommonModule , FormsModule],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order implements OnInit {
  cartItems !: ICartItem[];
  cart !: IUserCart;
  user!:IUser;
  total :number =0;
  staticURL = enviroment.staticFilesURL;
  defaultAddress: any = null;
  useDefaultAddress: boolean = true;  

newAddress = {
  city: '',
  street: '',
  phone: ''
};


  userData = {
    name: '',
    email: '',
    phone: '',
    address: ''
  };

  constructor(
    private _cartservice:CartService,
    private _orderservice: OrderService,
    private _userservice: UserService
  ){}

     ngOnInit(): void {
       this._cartservice.getUserCart().subscribe({
        next:(res)=>{
          this.cart = res.cart;
          this.cartItems = res.cart.cartItem;
          this.total = res.cart.totalPrice;
        }
       });
        this._userservice.getProfile().subscribe({
          next: (res) => {
          const user = res.user;
            this.defaultAddress = user.addresses.find((a: any) => a.isDefault);
             console.log("Default Address:", this.defaultAddress);  
          }
        })

     }

   placeOrder() {

  let orderBody: any = {
    useDefaultAddress: this.useDefaultAddress
  };

  // لو مش هيستخدم الديفولت → يبعت العنوان الجديد
  if (!this.useDefaultAddress) {
    orderBody.city = this.newAddress.city;
    orderBody.street = this.newAddress.street;
    orderBody.phone = this.newAddress.phone;
  }

  this._orderservice.createOrder(orderBody).subscribe({
    next: (res) => {
      console.log("ORDER DONE:", res);
      this.clearCart();
    },
    error: (err) => {
      console.log(err);
    }
  });
}



// placeOrder() {

//   const orderData = {
//     productItems: this.cartItems.map(item => ({
//       product: item.productId._id,
//       quantity: item.quantity,
//       price: item.price
//     })),
    
//     totalPrice: this.total,
    
//     name: this.userData.name,
//     email: this.userData.email,
//     phone: this.userData.phone,
//     address: this.userData.address,

//     paymentMethod: "cash"
//   };

//   this._orderservice.createOrder(orderData).subscribe({
//     next: (res) => {
//       console.log("Order Done:", res);
//       this.clearCart();
//     }
//   });
// }

// placeOrder() {

//   const finalAddress = this.useDefaultAddress 
//     ? this.defaultAddress
//     : {
//         city: this.userData.city,
//         street: this.userData.street,
//         phone: this.userData.phone
//       };

//   const orderData = {
//     productItems: this.cartItems.map(item => ({
//       product: item.productId._id,
//       quantity: item.quantity,
//       price: item.price
//     })),
    
//     totalPrice: this.total,
//     address: finalAddress,
//     phone: finalAddress.phone,
//     paymentMethod: "cash"
//   };

//   this._orderservice.createOrder(orderData).subscribe({
//     next: (res) => {
//       console.log("Order Done:", res);
//       this.clearCart();
//     }
//   });
// }



clearCart() {
  this._cartservice.clearUserCart().subscribe({
    next: () => {
      this.cartItems = [];
      this.total = 0;
      alert("Order confirmed successfully!");
    }
  });
}


}
