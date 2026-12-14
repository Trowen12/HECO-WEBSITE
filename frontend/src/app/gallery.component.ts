import { Component, HostListener, Input } from '@angular/core';
import { PhotoComponent } from './photo.component';

export interface GalleryItem {
  src?: string;
  kind?: 'image' | 'video';
  label: string;
}

/**
 * Asymmetrical photographic gallery with a lightbox.
 * Items without `src` render neutral HECO media placeholders.
 */
@Component({
  selector: 'heco-gallery',
  standalone: true,
  imports: [PhotoComponent],
  template: `
    <div class="gallery gallery--work-panels">
      @for (row of itemRows; track $index; let rowIndex = $index) {
        <div class="gallery__panel-row">
          @for (item of row; track $index; let itemIndex = $index) {
            <figure class="gallery__item gallery__panel"
                    [class.is-active]="isPanelActive(rowIndex, itemIndex)"
                    [attr.aria-label]="'View photograph: ' + item.label"
                    (mouseenter)="setActivePanel(rowIndex, itemIndex)"
                    (focus)="setActivePanel(rowIndex, itemIndex)"
                    (click)="open(rowIndex * panelsPerRow + itemIndex)"
                    role="button" tabindex="0"
                    (keydown.enter)="open(rowIndex * panelsPerRow + itemIndex)"
                    (keydown.space)="open(rowIndex * panelsPerRow + itemIndex); $event.preventDefault()">
              <div class="gallery__panel-media">
                <heco-photo [src]="item.src ?? ''" [kind]="item.kind ?? 'image'" [label]="item.label" [alt]="item.label"></heco-photo>
              </div>
              <div class="gallery__panel-shade"></div>
              <span class="gallery__panel-title">{{ item.label }}</span>
              <div class="gallery__panel-content">
                <p class="gallery__panel-tag">Field photograph</p>
                <h3>{{ item.label }}</h3>
                <span class="gallery__panel-link">Click to enlarge <span class="arrow" aria-hidden="true"></span></span>
              </div>
            </figure>
          }
        </div>
      }
    </div>

    @if (active !== null) {
      <div class="lightbox is-open" (click)="close()" role="dialog" aria-modal="true" [attr.aria-label]="items[active].label + ' viewer'">
        <div class="lightbox__box" (click)="$event.stopPropagation()">
          <button class="lightbox__close" (click)="close()" aria-label="Close">×</button>
          @if (items.length > 1) {
            <button class="lightbox__nav lightbox__nav--prev" (click)="step(-1)" aria-label="Previous">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5-7 7 7 7"></path></svg>
            </button>
            <button class="lightbox__nav lightbox__nav--next" (click)="step(1)" aria-label="Next">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 5 7 7-7 7"></path></svg>
            </button>
          }
          <div class="lightbox__photo">
            <heco-photo [src]="items[active].src ?? ''" [kind]="items[active].kind ?? 'image'" [label]="items[active].label" [alt]="items[active].label"></heco-photo>
          </div>
        </div>
      </div>
    }
  `
})
export class GalleryComponent {
  @Input() items: GalleryItem[] = [];
  active: number | null = null;
  readonly panelsPerRow = 5;
  private activePanels: number[] = [];

  get itemRows(): GalleryItem[][] {
    const rows: GalleryItem[][] = [];
    for (let index = 0; index < this.items.length; index += this.panelsPerRow) {
      rows.push(this.items.slice(index, index + this.panelsPerRow));
    }
    return rows;
  }

  isPanelActive(row: number, panel: number): boolean {
    return (this.activePanels[row] ?? 0) === panel;
  }

  setActivePanel(row: number, panel: number) {
    this.activePanels[row] = panel;
  }

  @HostListener('document:keydown.escape')
  onEsc() { this.close(); }

  open(i: number) { this.active = i; }
  close() { this.active = null; }
  step(d: number) {
    if (this.active === null || !this.items.length) return;
    this.active = (this.active + d + this.items.length) % this.items.length;
  }
}
