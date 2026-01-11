import { Routes } from '@angular/router';
import { OverviewComponent } from './pages/overview/overview.component';
import { CampaignsComponent } from './pages/campaigns/campaigns.component';
import { StatisticsComponent } from './pages/statistics/statistics.component';
import { TrainingComponent } from './pages/training/training.component';
import { CommunicationComponent } from './pages/communication/communication.component';
import { MediaComponent } from './pages/media/media.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'overview' },
  { path: 'overview', component: OverviewComponent },
  { path: 'campaigns', component: CampaignsComponent },
  { path: 'statistics', component: StatisticsComponent },
  { path: 'training', component: TrainingComponent },
  { path: 'communication', component: CommunicationComponent },
  { path: 'media', component: MediaComponent },
];
