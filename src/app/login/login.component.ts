import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../Services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  username: string = ""
  password: string = ""

  constructor(private api: ApiService, private router: Router) { }

  Login() {
    this.api.loginAPI(this.username, this.password).subscribe({
      next: (res: any) => {
        console.log(res);
        sessionStorage.setItem("username", JSON.stringify(res.username))
        this.username = ""
        this.password = ""
        alert(`Welcome ${res.username}`)
        this.router.navigateByUrl('/products')
      },
      error: (err) => {
        alert("Invalid Username or Password")
        this.username = ""
        this.password = ""
      }
    })
  }

}
