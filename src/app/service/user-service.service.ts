import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, count, delay, Observable, retry, shareReplay, timer } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {
  Users$?:Observable<any>;
  constructor(private http:HttpClient) { 
  }
  getUser():Observable<any>{
    if(!this.Users$){
      console.log("get From API")
      this.Users$ = this.http.get("https://dummyjson.com/users").pipe(
        retry({
          count:3,
          delay: (retryCount)=>{
                 return timer(1000);
          }
        }),
        catchError((err)=>{
          console.log(err);
          return err;
        }),
        shareReplay(1)
      )
      return this.Users$;
    }
    console.log("Get From Cache");
    return this.Users$;
  }
}
