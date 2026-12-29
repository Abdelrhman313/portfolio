import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  input,
  viewChild,
  viewChildren,
} from '@angular/core';

import { gsap, ScrollTrigger } from '../../core/gsap';
import { MediaService } from '../../core/media.service';
import { splitChars } from '../split-chars';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  templateUrl: './section-heading.component.html',
  styleUrls: ['./section-heading.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeadingComponent implements AfterViewInit, OnDestroy {
  /** e.g. "02 · The Origin" */
  readonly kicker = input.required<string>();
  /** The title, one entry per line. */
  readonly lines = input.required<string[]>();

  private readonly root = viewChild<ElementRef<HTMLElement>>('root');
  private readonly kickerEl = viewChild<ElementRef<HTMLElement>>('kickerEl');
  private readonly titleEl = viewChild<ElementRef<HTMLElement>>('titleEl');
  private readonly lineEls = viewChildren<ElementRef<HTMLElement>>('line');

  private ctx?: gsap.Context;

  constructor(
    private readonly zone: NgZone,
    private readonly media: MediaService,
  ) {}

  ngAfterViewInit(): void {
    const kicker = this.kickerEl()!.nativeElement;
    const title = this.titleEl()!.nativeElement;

    if (this.media.reducedMotion.matches) {
      gsap.set([kicker, title], { opacity: 1 });
      return;
    }

    this.zone.runOutsideAngular(() => {
      this.ctx = gsap.context(() => {
        const chars = Array.from(this.lineEls()).flatMap((line) => splitChars(line.nativeElement));
        const trigger = { trigger: this.root()!.nativeElement, start: 'top 80%', invalidateOnRefresh: true };

        ScrollTrigger.create({ ...trigger, onEnter: () => gsap.set(title, { opacity: 1 }) });
        gsap.fromTo(kicker, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', scrollTrigger: trigger });
        // Chars are not pre-hidden: the title appears whole, then each letter drops and
        // rises back in a left-to-right wave — the reference's exact behaviour.
        gsap.fromTo(
          chars,
          { y: '110%', opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power4.out', stagger: 0.03, immediateRender: false, scrollTrigger: trigger },
        );
      });
    });
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }
}
