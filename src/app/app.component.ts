import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { CURRICULUM } from './curriculum.data';
import { SidebarComponent } from "../sidebar/sidebar.component";

@Component({
  selector: 'app-root',
  imports: [
    SidebarComponent,
    MatButtonModule,
    MatCardModule,
    MatChipsModule
  ],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.component.scss'
})

export class AppComponent {
  protected readonly curriculum = CURRICULUM;
}
