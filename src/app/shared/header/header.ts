import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';


@Component({
  selector: 'app-header',
  imports: [RouterLink , RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {

   constructor(private _authService:AuthService ,private _router:Router){}
  name = '';
  role= '';

  ngOnInit(): void {
    this._authService.getUserData().subscribe((data)=>{
      if(data){
        this.name = data.name;
        this.role = data.role;
        console.log(this.name);
      }else{
        this.name ='';
        this.role = '';
      }
    })
  }

  logOut(){
    this._authService.logOut();
  this._router.navigate(['/home'])

  }

}
