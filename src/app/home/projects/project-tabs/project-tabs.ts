import {
  Component,
  ElementRef,
  inject,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
  Signal,
  viewChildren,
} from '@angular/core';

import { Project } from '../../../models/project';
import { LanguageService } from '../../../services/language.service';

/**
 * Only the selected tab is part of the tab order. The arrow keys switch
 * between the tabs, as users of a keyboard or screen reader expect it.
 */
@Component({
  selector: 'app-project-tabs',
  styleUrl: './project-tabs.scss',
  templateUrl: './project-tabs.html',
})
export class ProjectTabs {
  protected readonly languageService: LanguageService = inject(LanguageService);

  readonly projects: InputSignal<readonly Project[]> = input.required<readonly Project[]>();

  readonly selectedIndex: InputSignal<number> = input.required<number>();

  readonly selected: OutputEmitterRef<number> = output<number>();

  private readonly tabs: Signal<readonly ElementRef<HTMLButtonElement>[]> =
    viewChildren<ElementRef<HTMLButtonElement>>('tab');

  protected onKeydown(event: KeyboardEvent): void {
    const index: number | null = this.toTargetIndex(event.key);

    if (index !== null) {
      event.preventDefault();
      this.selected.emit(index);
      this.tabs()[index].nativeElement.focus();
    }
  }

  /**
   * Starts again at the other end after the last or first tab. Returns null
   * for all keys that do not switch tabs.
   */
  private toTargetIndex(key: string): number | null {
    const count: number = this.projects().length;
    const targets: Partial<Record<string, number>> = {
      ArrowLeft: (this.selectedIndex() - 1 + count) % count,
      ArrowRight: (this.selectedIndex() + 1) % count,
      End: count - 1,
      Home: 0,
    };

    return targets[key] ?? null;
  }
}
