import { Component } from '@angular/core';
import { CvService } from '../../../../services/cv.services';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';



@Component({
  selector: 'app-list-admin',
  imports: [RouterLink],
  templateUrl: './list-admin.html',
  styleUrl: './list-admin.css'
})
export class ListAdmin {
  cvs: any[] = [];
  loading: boolean = false;  // indica si estamos cargando los CVs
  expandedId: string | null = null;


  constructor(private cvServices: CvService) {}

  ngOnInit() {
    this.onLoadData();
  }

  onLoadData() {
    this.loading = true;  // empezamos a cargar
    this.cvServices.getAllCVs().subscribe({
      next: (data) => {
        console.log(data);
        this.cvs = data;
        this.loading = false; // terminó la carga
      },
      error: (error) => {
        console.log('Error al cargar los CVs', error);
        this.loading = false; // terminó la carga aunque haya error
      },
      complete: () => {}
    });
  }



onDelete(id: string) {
  if (!id) {
    console.error('ID no definido');
    return;
  }

  // Alerta de confirmación
  Swal.fire({
    title: '¿Estás seguro?',
    text: "¡No podrás revertir esto!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Sí, eliminarlo!',
    cancelButtonText: 'Cancelar'
  }).then((result) => {
    if (result.isConfirmed) {
      // Llamada al backend para eliminar
      this.cvServices.deleteCV(id).subscribe({
        next: () => {
          this.onLoadData(); // refresca la lista de CVs
          
          // Mensaje de éxito dentro del mismo flujo
          Swal.fire({
            title: '¡Eliminado!',
            text: 'La hoja de vida ha sido eliminada.',
            icon: 'success'
          });
        },
        error: (error) => {
          console.error('Error al eliminar el CV', error);
          
          // Mensaje de error dentro del mismo flujo
          Swal.fire({
            title: 'Error!',
            text: 'No se pudo eliminar la hoja de vida.',
            icon: 'error'
          });
        }
      });
    }
  });
}

toggleDetails(id: string) {
  if (this.expandedId === id) {
    this.expandedId = null; // Cierra si ya estaba abierto
  } else {
    this.expandedId = id; // Expande la fila seleccionada
  }
}

}
