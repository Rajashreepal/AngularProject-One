import { Component, signal } from '@angular/core';
import { HeaderComponent } from './Components/header/header';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './Components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent,RouterOutlet,FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Rajashree Project1');
}


