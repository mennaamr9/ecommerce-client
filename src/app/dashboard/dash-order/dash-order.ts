import { Component, OnInit } from '@angular/core';
import { IOrder, IOrdersResponse } from '../../core/models/order.model';
import { OrderService } from '../../core/services/order.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dash-order',
  imports: [CommonModule],
  templateUrl: './dash-order.html',
  styleUrl: './dash-order.css',
})
export class DashOrder implements OnInit {

  orders!:IOrder[];
  constructor(private _orderservice:OrderService){};

  ngOnInit(): void {
     this._orderservice.getAllOrders().subscribe({
      next:(res)=>{
        this.orders = res.data;
      }
     });
  }


trackByOrderId(index: number, order: IOrder) {
  return order._id;
}




}
