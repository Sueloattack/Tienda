import { Routes } from '@angular/router';
import { ProductoListComponent } from './producto-list/producto-list.component';
import { ProductoFormComponent } from './producto-form/producto-form.component';

export const routes: Routes = [
    { path: '', redirectTo: '/productos', pathMatch: 'full' },
    { path: 'productos', component: ProductoListComponent },
    { path: 'productos/nuevo', component: ProductoFormComponent },
    { path: 'productos/editar/:id', component: ProductoFormComponent }
];