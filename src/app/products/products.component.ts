import { Component } from '@angular/core';
import { ApiService } from '../Services/api.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SearchPipePipe } from '../Pipes/search-pipe.pipe';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  searchkey:string = " "
  products: any = []
  username: string = ""
  filteredProducts = this.products
  constructor(private api: ApiService, private router:Router) { }

  ngOnInit() {
    const storedUsername = sessionStorage.getItem('username');
    this.username = storedUsername ? JSON.parse(storedUsername) : ''
    this.getProducts()

  }

  getProducts() {
    this.api.getProductsAPI().subscribe((res: any) => {
      console.log(res);
      this.products = res.products
      console.log(this.products);
      this.filteredProducts = this.products
    })
  }

  viewProduct(id:string){
      this.router.navigateByUrl(`/view/product/${id}`)
  }

  filterProducts(){
    if(!this.searchkey){
      this.filteredProducts = this.products
    }
    else{
      const searchTerm = this.searchkey.toLowerCase()
      this.filteredProducts = this.products.filter((product:any)=>
        product.title.toLowerCase().includes(searchTerm)
      )
    }
  }

}
