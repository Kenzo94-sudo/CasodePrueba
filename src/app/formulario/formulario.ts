import { Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
 @ViewChild('modal', { static: true }) modal!: ElementRef<HTMLDialogElement>;
  @ViewChild('mensajeModal', { static: true }) mensajeModal!: ElementRef<HTMLParagraphElement>;
  
  nombre: string = '';
  apellido: string = '';
  email: string = '';
  telefono: string = '';
  interesCarrera: boolean = false;
  campoCarrera: string = '';
  interesCurso: boolean = false;
  campoCurso: string = '';
  terminos: boolean = false;

  mostrarMensaje(form: any) {
    if (!form.valid) {
      alert('Por favor, completa todos los campos requeridos correctamente.');
      return;
    }
        // Mostrar solo "EXITO" en el modal
    this.mensajeModal.nativeElement.textContent = 'MUCHAS GRACIAS';
    this.modal.nativeElement.showModal();

  }

  cerrarModal() {
    this.modal.nativeElement.close();
  }
}
