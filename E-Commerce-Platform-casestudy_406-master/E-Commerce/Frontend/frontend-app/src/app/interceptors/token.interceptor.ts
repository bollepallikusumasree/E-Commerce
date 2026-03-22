import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {

  constructor(private http:HttpClient, private router:Router){}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    const token = localStorage.getItem('token');

    let clonedReq = req;

    if(token){
      clonedReq = req.clone({
        setHeaders:{ Authorization:`Bearer ${token}` }
      });
    }

    return next.handle(clonedReq).pipe(

      catchError((err:HttpErrorResponse)=>{

        /*DO NOT REFRESH LOGOUT */
        if(req.url.includes('auth/logout')){
          localStorage.removeItem('token');
          localStorage.removeItem('refresh');
          this.router.navigate(['/login']);
          return throwError(()=>err);
        }

        /* REFRESH ONLY OTHER 401 */
        if(err.status===401){

          const refresh = localStorage.getItem('refresh');

          return this.http.post<any>(
            'http://localhost:5000/api/auth/refresh',
            {refreshToken:refresh}
          ).pipe(

            switchMap(res=>{

              localStorage.setItem('token',res.token);

              const retryReq = req.clone({
                setHeaders:{
                  Authorization:`Bearer ${res.token}`
                }
              });

              return next.handle(retryReq);

            })

          );
        }

        return throwError(()=>err);

      })

    );

  }
}
