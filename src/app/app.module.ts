import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AppComponent } from './app.component';
import { StudentDashboardComponent } from './component/stud-dashboard/stud-dashboard.component';
import { StudentTableComponent } from './component/stud-table/stud-table.component';
import { StudentFormComponent } from './component/stud-form/stud-form.component';

@NgModule({
  declarations: [
    AppComponent,
    StudentDashboardComponent,
    StudentFormComponent,
  StudentTableComponent
  ],

  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatSnackBarModule,
    MatCardModule,
     MatFormFieldModule,
      MatCheckboxModule,
       MatIconModule,
       MatButtonModule,
        MatInputModule
  ],

  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }