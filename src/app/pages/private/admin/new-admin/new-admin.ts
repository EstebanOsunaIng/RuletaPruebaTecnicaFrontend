import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CvService } from '../../../../services/cv.services';
import Swal from 'sweetalert2';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-new-admin',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './new-admin.html',
  styleUrls: ['./new-admin.css']
})
export class NewAdmin {
  cvForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private cvService: CvService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.cvForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      cedula: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      telefono: ['', Validators.pattern('^[0-9]+$')],
      email: ['', [Validators.email]],
      direccion: [''],
      ciudad: [''],
      genero: [''],
      edad: [''],
      nivelEducativo: [''],
      institucion: [''],
      titulo: [''],
      anioGraduacion: [''],
      empresa: [''],
      cargo: [''],
      funciones: [''],
      aniosExperiencia: [''],
      habilidades: [''],
      idiomas: ['']
 // FormArray para idiomas
         // FormArray aunque esté vacío
    });
  }

onSubmit(): void {
  if (this.cvForm.valid) {
    // Extraemos los valores del formulario
    const formValue = this.cvForm.value;

    // Convertimos arrays o strings en un string separado por comas
    const payload = {
      ...formValue,
      habilidades: Array.isArray(formValue.habilidades)
        ? formValue.habilidades.join(', ')
        : formValue.habilidades || '',
      idiomas: Array.isArray(formValue.idiomas)
        ? formValue.idiomas.join(', ')
        : formValue.idiomas || ''
    };

    // Llamada al servicio para crear CV
    this.cvService.createCV(payload).subscribe({
      next: (res) => {
        Swal.fire('Éxito!', 'La hoja de vida ha sido creada.', 'success');
        this.cvForm.reset(); // Limpia el formulario
      },
      error: (err) => {
        console.error('Error backend:', err);
        Swal.fire('Error!', 'No se pudo crear la hoja de vida.', 'error');
      }
    });
  } else {
    Swal.fire('Formulario inválido', 'Por favor completa todos los campos requeridos', 'warning');
  }
}

}
