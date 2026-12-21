import { Routes } from '@angular/router';

import { Home } from './home/home';
import { LegalNotice } from './legal/legal-notice/legal-notice';
import { PrivacyPolicy } from './legal/privacy-policy/privacy-policy';

/**
 * Unknown paths redirect to the home page. The wildcard must stay last,
 * because the router takes the first match.
 */
export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'legal-notice', component: LegalNotice },
  { path: 'privacy-policy', component: PrivacyPolicy },
  { path: '**', redirectTo: '' },
];
