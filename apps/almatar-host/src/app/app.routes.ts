import { NxWelcome } from './nx-welcome';
import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: 'hotels',
    loadChildren: () => import('hotels/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: 'flights',
    loadChildren: () => import('flights/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: 'payment',
    loadChildren: () => import('payment/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: '',
    component: NxWelcome,
  },
];
