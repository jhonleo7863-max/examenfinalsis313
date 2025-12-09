import { Routes } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Formulario } from './pages/formulario/formulario';
import { Imagenes } from './pages/imagenes/imagenes';
import { Menu } from './pages/menu/menu';

export const routes: Routes = [
    { path: 'menu', component: Menu},
    { path: 'imagenes', component: Imagenes },
    { path: 'formulario', component: Formulario },
    { path: '**', redirectTo: '' } 
];


