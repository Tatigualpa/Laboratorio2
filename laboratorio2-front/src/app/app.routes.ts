import { Routes } from '@angular/router';
import { TipoProductoComponent } from './pages/tipo-producto/tipo-producto';
import { Producto } from './pages/producto/producto';

export const routes: Routes = [
  { path: 'tipos', component: TipoProductoComponent },
  { path: 'productos', component: Producto },
  { path: '', redirectTo: 'tipos', pathMatch: 'full' }
];
