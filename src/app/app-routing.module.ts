import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'groceries',
    loadChildren: () => import('./pages/groceries/groceries.module').then( m => m.GroceriesPageModule)
  },
  {
    path: 'electricity-bills',
    loadChildren: () => import('./pages/electricity-bills/electricity-bills.module').then( m => m.ElectricityBillsPageModule)
  },
  {
    path: 'college-fees',
    loadChildren: () => import('./pages/college-fees/college-fees.module').then( m => m.CollegeFeesPageModule)
  },
  {
    path: 'others',
    loadChildren: () => import('./pages/others/others.module').then( m => m.OthersPageModule)
  }
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
