import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VisitorListComponent } from './components/visitor-list/visitor-list.component';
import { VisitorFormComponent } from './components/visitor-form/visitor-form.component';

const routes: Routes = [
  { path: '', redirectTo: '/visitors', pathMatch: 'full' },
  { path: 'visitors', component: VisitorListComponent },
  { path: 'add', component: VisitorFormComponent },
  { path: 'edit/:id', component: VisitorFormComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
