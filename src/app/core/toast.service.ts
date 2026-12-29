import { Injectable, computed, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Toast {
  id: number;
  message: string;
}

const MAX_VISIBLE = 3;

/** Signals-based toast feed: the last three toasts stay visible at a time. */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 0;
  private readonly list = signal<Toast[]>([]);
  private readonly list$ = new BehaviorSubject<Toast[]>([]);
  /** Observable mirror kept alive for components that subscribe (toaster). */
  readonly toasts$ = this.list$.asObservable();
  /** How many toasts are currently on screen. */
  readonly count = computed(() => this.list().length);

  error(message: string): void {
    this.list.update((current) => [...current, { id: ++this.nextId, message }].slice(-MAX_VISIBLE));
    this.list$.next(this.list());
  }

  dismiss(id: number): void {
    this.list.update((current) => current.filter((toast) => toast.id !== id));
    this.list$.next(this.list());
  }
}
