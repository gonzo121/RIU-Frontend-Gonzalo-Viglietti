import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  private readonly pendingOperations = signal(0);

  readonly isLoading = computed(() => this.pendingOperations() > 0);

  show(): void {
    this.pendingOperations.update((value) => value + 1);
  }

  hide(): void {
    this.pendingOperations.update((value) => Math.max(0, value - 1));
  }

  async run<T>(operation: () => T | Promise<T>, minDuration = 0): Promise<T> {
    this.show();

    const start = performance.now();

    try {
      const result = await operation();

      const elapsed = performance.now() - start;
      const remaining = minDuration - elapsed;

      if (remaining > 0) {
        await new Promise((resolve) => setTimeout(resolve, remaining));
      }

      return result;
    } finally {
      this.hide();
    }
  }
}
