import { Component, OnInit } from '@angular/core';
import { IUser } from '../../core/models/user.model';
import { UserService } from '../../core/services/user.service';
import { Router } from '@angular/router';
// import { Adduser } from './adduser/adduser';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {

  users!:IUser[];

  constructor(private _userService:UserService , private _router:Router){}

  ngOnInit(): void {
    this._userService.getAllUsers().subscribe({
      next:(res)=>{
        this.users = res.user;
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

  AddButtun(){
    this._router.navigate(['/adduser'])
  }

}
