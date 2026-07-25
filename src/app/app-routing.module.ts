import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './commoncomponent/login/login.component';
import { RegisterComponent } from './commoncomponent/register/register.component';
import { ForgotPasswordComponent } from './commoncomponent/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './commoncomponent/reset-password/reset-password.component';
import { DashboardComponent } from './navigatingcomponents/dashboard/dashboard.component';
import { ProjectsComponent } from './navigatingcomponents/projects/projects.component';
import { UploadBlueprintComponent } from './navigatingcomponents/upload-blueprint/upload-blueprint.component';
import { AiAnalysisComponent } from './navigatingcomponents/ai-analysis/ai-analysis.component';
import { ReportsComponent } from './navigatingcomponents/reports/reports.component';
import { ViolationsComponent } from './navigatingcomponents/violations/violations.component';
import { SettingsComponent } from './navigatingcomponents/settings/settings.component';
import { DetectedElementsComponent } from './navigatingcomponents/detected-elements/detected-elements.component';
import { ViolationDetailsComponent } from './navigatingcomponents/violation-details/violation-details.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'reset-password', component: ResetPasswordComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'projects', component: ProjectsComponent },
  { path: 'upload-blueprint', component: UploadBlueprintComponent },
  { path: 'ai-analysis', component: AiAnalysisComponent },
  { path: 'detected-elements', component: DetectedElementsComponent },
  { path: 'reports', component: ReportsComponent },
  { path: 'violations', component: ViolationsComponent },
  { path: 'violations/:id', component: ViolationDetailsComponent },
  { path: 'violation-details/:id', component: ViolationDetailsComponent },
  { path: 'violation-details', component: ViolationDetailsComponent },
  { path: 'settings', component: SettingsComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
