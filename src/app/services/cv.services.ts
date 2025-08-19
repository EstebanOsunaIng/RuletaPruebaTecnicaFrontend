import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';
import { environment } from '../../enviroments/enviroments';
import { CV } from '../interfaces/interfaces-cv'; // Asegúrate de que este modelo esté definido correctamente

@Injectable({
  providedIn: 'root'
})
export class CvService {
  private apiUrl = environment.apiUrl; 

  constructor(
    private http: HttpClient,
    private authServices: AuthService
  ) {}

  /** Crear un nuevo CV */
  createCV(newCV: CV): Observable<CV> {
    return this.http.post<CV>(
      `${this.apiUrl}/cv`,
      newCV,
      { headers: this.authServices.getHeaders() }
    );
  }



  /** Obtener todos los CVs */
  getAllCVs(): Observable<CV[]> {
    return this.http.get<CV[]>(`${this.apiUrl}/cv`,
        { headers: this.authServices.getHeaders() }
    );

  }

  /** Obtener un CV por ID */
  getCVById(id: string): Observable<CV> {
    return this.http.get<CV>(
      `${this.apiUrl}/cv/${id}`,
      { headers: this.authServices.getHeaders() }
    );
  }

  /** Eliminar un CV */
  deleteCV(id: string): Observable<CV> {
    return this.http.delete<CV>(
      `${this.apiUrl}/cv/${id}`,
      { headers: this.authServices.getHeaders() }
    );
  }

  /** Actualizar un CV */
  updateCV(id: string, updateCV: CV): Observable<CV> {
    return this.http.patch<CV>(
      `${this.apiUrl}/cv/${id}`,
      updateCV,
      { headers: this.authServices.getHeaders() }
    );
  }
}
