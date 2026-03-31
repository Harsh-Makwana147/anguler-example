import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MycompComponent } from './mycomp/mycomp.component';
import { HomeComponent } from './home/home.component';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink,HomeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  constructor(){
    setTimeout(()=>{
      this.title="first page";
    },3000)
  }
  title = 'index page';

}
