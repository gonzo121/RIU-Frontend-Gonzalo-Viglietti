import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-franchise-chip',
  imports: [
    MatChipsModule,
    NgOptimizedImage,
  ],
  templateUrl: './franchise-chip.html',
  styleUrl: './franchise-chip.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FranchiseChip {
  readonly franchise = input.required<string>();
}
