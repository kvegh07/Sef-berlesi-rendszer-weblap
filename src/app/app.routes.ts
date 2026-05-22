import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { BerlesekComponent } from './components/berlesek/berlesek';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'berlesek', component: BerlesekComponent },
  { path: '**', redirectTo: '' }
];