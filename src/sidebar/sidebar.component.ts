import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { CURRICULUM } from '../app/curriculum.data';


@Component({
  selector: 'app-sidebar',
  imports: [
    MatButtonModule, MatDividerModule, MatIconModule
  ],
  templateUrl: './sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  protected readonly curriculum = CURRICULUM;
}
