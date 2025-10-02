// src/app/shared/ui/table/table.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule],
  template: `

    <table class="table table-striped table-hover table-bordered table-sm">
      <thead>
        <tr>
          @for (h of headers; track $index) {
            @if (h === 'Actions') {
              <th class="actions col-2" scope="col">{{ h }}</th>
            } @else {
              <th class="non-actions col-2"  scope="col">{{ h }}</th>
            }
          }
        </tr>
      </thead>
      <tbody>
        <ng-content></ng-content>
      </tbody>
    </table>
    <ng-content select="[table-footer]"></ng-content>


    
  `
})
export class TableComponent {
  @Input() headers: string[] = [];
}
