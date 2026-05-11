import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../services/crud.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  IsloggedIn:boolean
  currentUser: any;

  constructor(private service:CrudService,private router:Router) { }

  ngOnInit(): void {
    this.IsloggedIn=this.service.isLoggedIn();
    if(this.IsloggedIn){
      this.currentUser = this.service.userDetails();
      console.log("Current User:", this.currentUser);
    }
  }
  logout(){
    console.log("logout")
      
    localStorage.clear()
    
      this.router.navigate(['/']).then(()=>{
        window.location.reload()
      })
  }
  connexion(){
    this.router.navigate(['/login']).then(()=>{
      window.location.reload()
    })

  }

}
