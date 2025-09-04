import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError, timer } from 'rxjs';
import { retry, catchError, shareReplay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class RetryServiceService {
  private user$?: Observable<any>; 

  constructor(private http: HttpClient) {}

  GetData(): Observable<any> {
    if (!this.user$) {
      this.user$ = this.http.get("https://jsonplaceholder.typicode.com/users").pipe(
        retry({
          count: 3, 
          delay: (error, retryCount) => {
            console.log(`🔄 Attempt #${retryCount + 1}`);
            return timer(1000);
          }
        }),
        catchError(error => {
          console.error("❌ Failed after 4 attempts:", error);
          // clear cache on error, so next call will retry fresh
          this.user$ = undefined;
          return throwError(() => error);
        }),
        shareReplay(1) // cache the last successful response
      );
    }
    return this.user$;
  }
}
