import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../Services/api.service';

@Component({
  selector: 'app-view',
  standalone: true,
  imports: [],
  templateUrl: './view.component.html',
  styleUrl: './view.component.css'
})
export class ViewComponent {

  productId:string =""
  productDetails:any

  constructor(private ar:ActivatedRoute, private api:ApiService){}

  ngOnInit(){
    this.ar.params.subscribe((res:any)=>{
      this.productId = res.id
    })
    this.getProductDetails()
  }

  getProductDetails(){
    this.api.getSingleProductsAPI(this.productId).subscribe((res:any)=>{
      // console.log(res);
      this.productDetails = res
      console.log(this.productDetails);
    })
  }


}
