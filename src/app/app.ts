import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Formulario } from './formulario/formulario';


@Component({
  selector: 'app-root',
  imports: [Formulario],
  template: '<app-formulario></app-formulario>',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('casos_pruebas');

}
