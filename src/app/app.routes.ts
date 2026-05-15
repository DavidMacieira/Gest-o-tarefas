import { Routes } from '@angular/router';

import { ColaboradoresComponent } from './componentes/colaboradores/colaboradores';
import { AtribuicaoComponent } from './componentes/atribuicao/atribuicao';
import { DashboardComponent } from './componentes/dashboard/dashboard';

export const routes: Routes = [
  { path: 'colaboradores', component: ColaboradoresComponent },
  { path: 'atribuicao', component: AtribuicaoComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' }
];