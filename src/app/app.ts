import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink], // Adiciona estes dois aqui
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'gestao-tarefas';
}