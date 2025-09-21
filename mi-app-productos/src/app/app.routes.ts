import { Routes } from '@angular/router';
import { ProductoListComponent } from './producto-list/producto-list.component';

export const routes: Routes = [
    { path: '', redirectTo: '/productos', pathMatch: 'full' },
    { path: 'productos', component: ProductoListComponent }
];