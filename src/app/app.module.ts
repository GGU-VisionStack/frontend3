import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './commoncomponent/login/login.component';
import { NavebarComponent } from './commoncomponent/navebar/navebar.component';
import { DashboardComponent } from './navigatingcomponents/dashboard/dashboard.component';
import { ProjectsComponent } from './navigatingcomponents/projects/projects.component';
import { UploadBlueprintComponent } from './navigatingcomponents/upload-blueprint/upload-blueprint.component';
import { AiAnalysisComponent } from './navigatingcomponents/ai-analysis/ai-analysis.component';
import { ReportsComponent } from './navigatingcomponents/reports/reports.component';
import { ViolationsComponent } from './navigatingcomponents/violations/violations.component';
import { DetectedElementsComponent } from './navigatingcomponents/detected-elements/detected-elements.component';
import { ViolationDetailsComponent } from './navigatingcomponents/violation-details/violation-details.component';
import { RegisterComponent } from './commoncomponent/register/register.component';
import { SettingsComponent } from './navigatingcomponents/settings/settings.component';
import { ForgotPasswordComponent } from './commoncomponent/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './commoncomponent/reset-password/reset-password.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    NavebarComponent,
    DashboardComponent,
    ProjectsComponent,
    UploadBlueprintComponent,
    AiAnalysisComponent,
    ReportsComponent,
    ViolationsComponent,
    DetectedElementsComponent,
    ViolationDetailsComponent,
    RegisterComponent,
    SettingsComponent,
    ForgotPasswordComponent,
    ResetPasswordComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    NgxExtendedPdfViewerModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
