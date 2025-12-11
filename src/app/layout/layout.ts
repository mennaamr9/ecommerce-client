import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { AuthService } from '../core/services/auth.service';
import { Header } from '../shared/header/header';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Header],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  //   constructor(private _authService:AuthService){}
  //   name = '';
  //   ngOnInit(): void {
  //     this._authService.getUserData().subscribe((data)=>{
  //       if(data){
  //         this.name = data.name;
  //         console.log(this.name);
  //       }else{
  //         this.name ='';
  //       }
  //     })
  //   }
  //   logOut(){
  //     this._authService.logOut();
  //   }
}
