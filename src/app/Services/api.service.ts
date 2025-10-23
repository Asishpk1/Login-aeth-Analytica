import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  serverUrl:string = 'api/auth/login'

  constructor(private http:HttpClient) { }

  loginAPI(username:string,password:string){
    const body = {username,password}

    return this.http.post(`${this.serverUrl}`,body, {headers: { 'Content-Type': 'application/json' },withCredentials: true})
  }

  getProductsAPI(){
    return this.http.get('https://dummyjson.com/products')
  }
  getSingleProductsAPI(id:string){
    return this.http.get(`https://dummyjson.com/products/${id}`)
  }
}
