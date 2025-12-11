import { Injectable } from '@angular/core';
import { enviroment } from '../../../enviroments/enviroment';
import { ILoginData, ILoginRes, ITokenDecode } from '../models/auth.model';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  apiURL = enviroment.apiURL + '/auth/login';

   private userData = new  BehaviorSubject<ITokenDecode | null>(null)

  // dependancie injection
  constructor(private _http: HttpClient, private _router: Router) {}

  login(data: ILoginData) {
    return this._http.post<ILoginRes>(this.apiURL, data).pipe(
      tap((res) => {
        console.log('res', res);
        //1-get token from response
        const token = res.data;
        // 2- save token in local storage
        this.setToken(token);
        //3- decode token
        const decode = this.tokenDecode(token);
        if (decode) {
          if (decode.role === 'admin') {
            //route using code
            this._router.navigate(['/dashboard', 'home']);
          } else {
            this._router.navigate(['/home']);
          }
          //store data to observable
          this.userData.next(decode)
        }
      })
    );
  }


 checkToken(){
   const token = this.getToken();
   console.log(token)
   if(token){
      const decode = this.tokenDecode(token);
      if(decode){
        const exp = decode.exp * 1000;
        console.log(exp);
        console.log(Date.now());

        if(Date.now() < exp){
            this.userData.next(decode);
        }else{
          this.logOut();
        }        
      }
      // this.userData.next(decode);
   }
 }


  isValidToken(token:string){
    
    if(token){
      const decode = this.tokenDecode(token);
      if(decode){
        const exp = decode.exp * 1000;
        if(Date.now() < exp){
         return true
        }
      }
    }
    return false
  }

    isAuthanticateUser(){
    const token = this.getToken();
    console.log(token);
    
    if(token){
      if(this.isValidToken(token)){
        const decode = this.tokenDecode(token);
        if(decode?.role === 'user'){
           return true
        }
       
      }
    }
    return false;
  }


      isAuthanticateAdmin(){
    const token = this.getToken();
    if(token){
      if(this.isValidToken(token)){
        const decode = this.tokenDecode(token);
        if(decode?.role === 'admin'){
           return true
        }
       
      }
    }
    return false;
  }



  logOut(){
    localStorage.removeItem(this.TOKEN_KEY);
    this.userData.next(null);
  }

  getUserData(){
    return this.userData.asObservable();
  }

  private TOKEN_KEY: string = 'token';

  private setToken(token: string) {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  public getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  //null يعني حصلت مشكله
  private tokenDecode(token: string): ITokenDecode | null {
    try {
      const decode = jwtDecode<ITokenDecode>(token);
      // console.log(decode.role);
      return decode;
    } catch (err) {
      return null;
    }
  }
}
