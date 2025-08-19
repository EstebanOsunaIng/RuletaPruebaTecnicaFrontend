import { Component } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { IconsModule } from '../../../iconsModel/icons.model';


@Component({
  selector: 'app-dashboard',
  imports: [RouterModule, RouterLink, IconsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
constructor(private router: Router) {}

  cerrarSesion() {
    // Limpiar token o cualquier dato de sesión
    localStorage.removeItem('token');

    // Redirigir al login
    this.router.navigate(['/login']);
  }
}