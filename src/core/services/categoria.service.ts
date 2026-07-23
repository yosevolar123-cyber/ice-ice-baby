import { Injectable, inject } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';

import { HttpService } from './http.service';
import { Categoria } from '../models';
import { CATEGORIAS_INVENTARIO } from '../data/inventory-data.const';

@Injectable({ providedIn: 'root' })
export class CategoriaService {
  private http = inject(HttpService);

  getAll(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>('/categorias').pipe(
      catchError(() => of(CATEGORIAS_INVENTARIO)),
    );
  }

  create(payload: { nombre: string; slug?: string }): Observable<Categoria> {
    return this.http.post<Categoria>('/categorias', payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`/categorias/${id}`);
  }
}

