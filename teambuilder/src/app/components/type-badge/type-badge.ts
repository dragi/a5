import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-type-badge',
  styleUrl: './type-badge.scss',
  templateUrl: './type-badge.html',
})
export class TypeBadge {
  type = input.required<string>();
}