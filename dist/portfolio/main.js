"use strict";
(self["webpackChunkportfolio"] = self["webpackChunkportfolio"] || []).push([["main"],{

/***/ 92
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppComponent: () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var _core_intro_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./core/intro.service */ 2943);
/* harmony import */ var _core_smooth_scroll_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./core/smooth-scroll.service */ 5897);
/* harmony import */ var _data_portfolio_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./data/portfolio.data */ 3705);
/* harmony import */ var _layout_custom_cursor_custom_cursor_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./layout/custom-cursor/custom-cursor.component */ 4723);
/* harmony import */ var _layout_preloader_preloader_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./layout/preloader/preloader.component */ 7959);
/* harmony import */ var _layout_scroll_progress_scroll_progress_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./layout/scroll-progress/scroll-progress.component */ 7559);
/* harmony import */ var _layout_section_rail_section_rail_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./layout/section-rail/section-rail.component */ 5873);
/* harmony import */ var _layout_site_footer_site_footer_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./layout/site-footer/site-footer.component */ 7051);
/* harmony import */ var _layout_site_nav_site_nav_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./layout/site-nav/site-nav.component */ 9287);
/* harmony import */ var _layout_toaster_toaster_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./layout/toaster/toaster.component */ 1011);
/* harmony import */ var _sections_about_about_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./sections/about/about.component */ 509);
/* harmony import */ var _sections_contact_contact_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./sections/contact/contact.component */ 4805);
/* harmony import */ var _sections_experience_experience_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./sections/experience/experience.component */ 9579);
/* harmony import */ var _sections_hero_hero_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./sections/hero/hero.component */ 7279);
/* harmony import */ var _sections_projects_projects_component__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./sections/projects/projects.component */ 6507);
/* harmony import */ var _sections_skills_skills_component__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./sections/skills/skills.component */ 307);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/core */ 6124);

















function AppComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](0, "app-preloader", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵlistener"]("finished", function AppComponent_Conditional_0_Template_app_preloader_finished_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵresetView"](ctx_r1.intro.hidePreloader());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("initials", ctx_r1.profile.initials)("avatar", "assets/images/avatar-sm.webp");
  }
}
class AppComponent {
  constructor(intro, smoothScroll) {
    this.intro = intro;
    this.smoothScroll = smoothScroll;
    this.profile = _data_portfolio_data__WEBPACK_IMPORTED_MODULE_2__.PROFILE;
  }
  ngOnInit() {
    // Before any child hooks run, so the preloader can pause scrolling.
    this.smoothScroll.init();
  }
  static {
    this.ɵfac = function AppComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || AppComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵdirectiveInject"](_core_intro_service__WEBPACK_IMPORTED_MODULE_0__.IntroService), _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵdirectiveInject"](_core_smooth_scroll_service__WEBPACK_IMPORTED_MODULE_1__.SmoothScrollService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵdefineComponent"]({
      type: AppComponent,
      selectors: [["app-root"]],
      decls: 17,
      vars: 4,
      consts: [[3, "initials", "avatar"], ["href", "#main-content", 1, "skip-link"], [1, "site-bg"], [3, "initials"], ["id", "main-content"], [3, "socials", "email"], [3, "finished", "initials", "avatar"]],
      template: function AppComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵconditionalCreate"](0, AppComponent_Conditional_0_Template, 1, 2, "app-preloader", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelement"](1, "app-scroll-progress")(2, "app-custom-cursor");
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](3, "a", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵtext"](4, "Skip to content");
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](5, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelement"](6, "app-section-rail")(7, "app-site-nav", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementStart"](8, "main", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelement"](9, "app-hero")(10, "app-about")(11, "app-experience")(12, "app-projects")(13, "app-skills")(14, "app-contact");
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelement"](15, "app-site-footer", 5)(16, "app-toaster");
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵconditional"](ctx.intro.showPreloader() ? 0 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("initials", ctx.profile.initials);
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵproperty"]("socials", ctx.profile.socials)("email", ctx.profile.email);
        }
      },
      dependencies: [_layout_preloader_preloader_component__WEBPACK_IMPORTED_MODULE_4__.PreloaderComponent, _layout_scroll_progress_scroll_progress_component__WEBPACK_IMPORTED_MODULE_5__.ScrollProgressComponent, _layout_custom_cursor_custom_cursor_component__WEBPACK_IMPORTED_MODULE_3__.CustomCursorComponent, _layout_section_rail_section_rail_component__WEBPACK_IMPORTED_MODULE_6__.SectionRailComponent, _layout_site_nav_site_nav_component__WEBPACK_IMPORTED_MODULE_8__.SiteNavComponent, _sections_hero_hero_component__WEBPACK_IMPORTED_MODULE_13__.HeroComponent, _sections_about_about_component__WEBPACK_IMPORTED_MODULE_10__.AboutComponent, _sections_experience_experience_component__WEBPACK_IMPORTED_MODULE_12__.ExperienceComponent, _sections_projects_projects_component__WEBPACK_IMPORTED_MODULE_14__.ProjectsComponent, _sections_skills_skills_component__WEBPACK_IMPORTED_MODULE_15__.SkillsComponent, _sections_contact_contact_component__WEBPACK_IMPORTED_MODULE_11__.ContactComponent, _layout_site_footer_site_footer_component__WEBPACK_IMPORTED_MODULE_7__.SiteFooterComponent, _layout_toaster_toaster_component__WEBPACK_IMPORTED_MODULE_9__.ToasterComponent],
      encapsulation: 2
    });
  }
}

/***/ },

/***/ 5303
/*!************************************************!*\
  !*** ./src/app/core/active-section.service.ts ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ActiveSectionService: () => (/* binding */ ActiveSectionService),
/* harmony export */   SECTION_IDS: () => (/* binding */ SECTION_IDS)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 4198);



const SECTION_IDS = ['hero', 'about', 'experience', 'projects', 'skills', 'contact'];
/** The section the nav highlights: the last one to cross its visibility threshold. */
class ActiveSectionService {
  constructor() {
    this.current = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)('hero', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "current"
    }] : /* istanbul ignore next */[]));
    this.current$ = new rxjs__WEBPACK_IMPORTED_MODULE_1__.BehaviorSubject('hero');
    this.active$ = this.current$.asObservable().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.distinctUntilChanged)());
    /** Current active section as a signal. */
    this.active = this.current;
  }
  set(id) {
    this.current.set(id);
    this.current$.next(id);
  }
  static {
    this.ɵfac = function ActiveSectionService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ActiveSectionService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: ActiveSectionService,
      factory: ActiveSectionService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 653
/*!******************************!*\
  !*** ./src/app/core/gsap.ts ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ScrollTrigger: () => (/* reexport safe */ gsap_ScrollTrigger__WEBPACK_IMPORTED_MODULE_1__.ScrollTrigger),
/* harmony export */   gsap: () => (/* reexport safe */ gsap__WEBPACK_IMPORTED_MODULE_0__.gsap)
/* harmony export */ });
/* harmony import */ var gsap__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! gsap */ 9582);
/* harmony import */ var gsap_ScrollTrigger__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! gsap/ScrollTrigger */ 2393);


// Registered once, on first import — every animated component imports gsap from here.
gsap__WEBPACK_IMPORTED_MODULE_0__.gsap.registerPlugin(gsap_ScrollTrigger__WEBPACK_IMPORTED_MODULE_1__.ScrollTrigger);
gsap__WEBPACK_IMPORTED_MODULE_0__.gsap.defaults({
  ease: 'power3.out',
  duration: 0.8
});


/***/ },

/***/ 2943
/*!***************************************!*\
  !*** ./src/app/core/intro.service.ts ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   IntroService: () => (/* binding */ IntroService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 6042);
/* harmony import */ var _media_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./media.service */ 6657);




const STORAGE_KEY = 'journal-loaded';
function readFlag() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}
function writeFlag() {
  try {
    sessionStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // Storage can be unavailable (private mode); the preloader simply runs again.
  }
}
/**
 * Coordinates the first-visit preloader with the hero entrance: the hero waits for
 * `ready$`, which fires immediately when the preloader is skipped.
 */
class IntroService {
  constructor(media) {
    /** The preloader runs once per tab session, and never with reduced motion. */
    this.showPreloader = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)(false, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "showPreloader"
    }] : /* istanbul ignore next */[]));
    this.ready = new rxjs__WEBPACK_IMPORTED_MODULE_1__.ReplaySubject(1);
    this.ready$ = this.ready.asObservable();
    const seen = readFlag();
    this.showPreloader = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)(!seen && !media.reducedMotion.matches, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "showPreloader"
    }] : /* istanbul ignore next */[]));
    if (!this.showPreloader()) {
      // Unlike the reference, reduced motion also releases the hero here, so it never stays blank.
      writeFlag();
      this.ready.next();
    }
  }
  /** Hides the preloader DOM once its curtain animation is done. */
  hidePreloader() {
    this.showPreloader.set(false);
  }
  /** The preloader content has faded out and the curtain starts lifting. */
  release() {
    this.ready.next();
  }
  /** The curtain is gone; later visits in this tab skip the preloader. */
  complete() {
    writeFlag();
    this.ready.next();
  }
  static {
    this.ɵfac = function IntroService_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || IntroService)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_media_service__WEBPACK_IMPORTED_MODULE_2__.MediaService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: IntroService,
      factory: IntroService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 6657
/*!***************************************!*\
  !*** ./src/app/core/media.service.ts ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LiveQuery: () => (/* binding */ LiveQuery),
/* harmony export */   MediaService: () => (/* binding */ MediaService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);


/** A live `matchMedia` query: `matches` is read synchronously, `changes` replays and follows it. */
class LiveQuery {
  constructor(query) {
    const list = window.matchMedia(query);
    this.state = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject(list.matches);
    this.changes = this.state.asObservable();
    list.addEventListener('change', event => this.state.next(event.matches));
  }
  get matches() {
    return this.state.value;
  }
}
/** Media queries that switch layout or behaviour, read before first render so nothing flashes. */
class MediaService {
  constructor() {
    this.reducedMotion = new LiveQuery('(prefers-reduced-motion: reduce)');
    /** md and up: robot in the hero's right column, desktop project rows. */
    this.desktop = new LiveQuery('(min-width: 768px)');
    /** lg and up: the orbiting skills diagram (chips below). */
    this.wide = new LiveQuery('(min-width: 1024px)');
    this.hoverNone = new LiveQuery('(hover: none)');
    /** Checked once, like the reference's custom cursor. */
    this.coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  }
  static {
    this.ɵfac = function MediaService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || MediaService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: MediaService,
      factory: MediaService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 6517
/*!****************************************************!*\
  !*** ./src/app/core/section-observer.directive.ts ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SectionObserverDirective: () => (/* binding */ SectionObserverDirective)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 6124);
/* harmony import */ var _active_section_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./active-section.service */ 5303);



/** Marks a page section active once `sectionThreshold` of it is in view. */
class SectionObserverDirective {
  constructor(host, zone, activeSection) {
    this.host = host;
    this.zone = zone;
    this.activeSection = activeSection;
    this.appSection = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(/* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "appSection"
    }] : /* istanbul ignore next */[]));
    this.sectionThreshold = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(0.3, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "sectionThreshold"
    }] : /* istanbul ignore next */[]));
    /** Emits every time the section crosses its threshold into view. */
    this.sectionEnter = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.output)();
  }
  ngAfterViewInit() {
    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= this.sectionThreshold()) {
          this.zone.run(() => {
            this.activeSection.set(this.appSection());
            this.sectionEnter.emit();
          });
        }
      }, {
        threshold: this.sectionThreshold()
      });
      this.observer.observe(this.host.nativeElement);
    });
  }
  ngOnDestroy() {
    this.observer?.disconnect();
  }
  static {
    this.ɵfac = function SectionObserverDirective_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || SectionObserverDirective)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ElementRef), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_active_section_service__WEBPACK_IMPORTED_MODULE_3__.ActiveSectionService));
    };
  }
  static {
    this.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineDirective"]({
      type: SectionObserverDirective,
      selectors: [["", "appSection", ""]],
      inputs: {
        appSection: [1, "appSection"],
        sectionThreshold: [1, "sectionThreshold"]
      },
      outputs: {
        sectionEnter: "sectionEnter"
      }
    });
  }
}

/***/ },

/***/ 5897
/*!***********************************************!*\
  !*** ./src/app/core/smooth-scroll.service.ts ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SmoothScrollService: () => (/* binding */ SmoothScrollService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var lenis__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lenis */ 5064);
/* harmony import */ var _gsap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./gsap */ 653);
/* harmony import */ var _media_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./media.service */ 6657);





/** Lenis smooth wheel scrolling driven by the GSAP ticker, wired to ScrollTrigger. */
class SmoothScrollService {
  constructor(zone, media) {
    this.zone = zone;
    this.media = media;
    this.initialized = false;
    this.tick = time => this.lenis?.raf(time * 1000);
  }
  init() {
    if (this.initialized) return;
    this.initialized = true;
    this.zone.runOutsideAngular(() => {
      // Reduced motion keeps native scrolling, which ScrollTrigger follows on its own.
      if (!this.media.reducedMotion.matches) {
        this.lenis = new lenis__WEBPACK_IMPORTED_MODULE_1__["default"]({
          duration: 1.2,
          easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          touchMultiplier: 2
        });
        this.lenis.on('scroll', _gsap__WEBPACK_IMPORTED_MODULE_2__.ScrollTrigger.update);
        _gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.ticker.add(this.tick);
        _gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.ticker.lagSmoothing(0);
      }
      setTimeout(() => _gsap__WEBPACK_IMPORTED_MODULE_2__.ScrollTrigger.refresh(true), 150);
      setTimeout(() => _gsap__WEBPACK_IMPORTED_MODULE_2__.ScrollTrigger.refresh(true), 600);
      window.addEventListener('load', () => _gsap__WEBPACK_IMPORTED_MODULE_2__.ScrollTrigger.refresh(true), {
        once: true
      });
    });
  }
  stop() {
    this.lenis?.stop();
  }
  start() {
    this.lenis?.start();
  }
  ngOnDestroy() {
    _gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.ticker.remove(this.tick);
    this.lenis?.destroy();
  }
  static {
    this.ɵfac = function SmoothScrollService_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || SmoothScrollService)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_media_service__WEBPACK_IMPORTED_MODULE_3__.MediaService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: SmoothScrollService,
      factory: SmoothScrollService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 6306
/*!*********************************!*\
  !*** ./src/app/core/springs.ts ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EASE_DEFAULT: () => (/* binding */ EASE_DEFAULT),
/* harmony export */   FLIP_SPRING: () => (/* binding */ FLIP_SPRING),
/* harmony export */   GLOW_IN_SPRING: () => (/* binding */ GLOW_IN_SPRING),
/* harmony export */   GLOW_OUT_SPRING: () => (/* binding */ GLOW_OUT_SPRING),
/* harmony export */   INDICATOR_SPRING: () => (/* binding */ INDICATOR_SPRING),
/* harmony export */   cubicBezier: () => (/* binding */ cubicBezier),
/* harmony export */   springEase: () => (/* binding */ springEase)
/* harmony export */ });
/**
 * A GSAP ease that follows a damped spring (mass 1) released from rest at 0 towards 1,
 * sampled over `duration` seconds. Used to reproduce the reference's motion springs.
 */
function springEase(stiffness, damping, duration) {
  const w0 = Math.sqrt(stiffness);
  const zeta = damping / (2 * w0);
  if (zeta >= 1) {
    // Critically damped (overdamped springs are close enough to treat the same way).
    return p => p >= 1 ? 1 : 1 - (1 + w0 * p * duration) * Math.exp(-w0 * p * duration);
  }
  const wd = w0 * Math.sqrt(1 - zeta * zeta);
  return p => {
    if (p >= 1) return 1;
    const t = p * duration;
    return 1 - Math.exp(-zeta * w0 * t) * (Math.cos(wd * t) + zeta * w0 / wd * Math.sin(wd * t));
  };
}
/** A GSAP ease equivalent to CSS `cubic-bezier(x1, y1, x2, y2)`. */
function cubicBezier(x1, y1, x2, y2) {
  const bezier = (t, a, b) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  const slope = (t, a, b) => 3 * a * (1 - t) ** 2 + 6 * (b - a) * t * (1 - t) + 3 * (1 - b) * t * t;
  return x => {
    if (x <= 0 || x >= 1) return x;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const error = bezier(t, x1, x2) - x;
      const d = slope(t, x1, x2);
      if (Math.abs(error) < 1e-5 || d === 0) break;
      t -= error / d;
    }
    return bezier(Math.min(1, Math.max(0, t)), y1, y2);
  };
}
/** Tailwind's default transition timing, cubic-bezier(0.4, 0, 0.2, 1). */
const EASE_DEFAULT = cubicBezier(0.4, 0, 0.2, 1);
function spring(stiffness, damping, duration) {
  return {
    ease: springEase(stiffness, damping, duration),
    duration
  };
}
/** Nav link 3D flip (stiffness 100, damping 20). */
const FLIP_SPRING = spring(100, 20, 0.85);
/** Nav glow scale on hover in (300 / 25). */
const GLOW_IN_SPRING = spring(300, 25, 0.5);
/** Nav glow scale back to rest (550 / 30). */
const GLOW_OUT_SPRING = spring(550, 30, 0.35);
/** Active nav indicator (400 / 30). */
const INDICATOR_SPRING = spring(400, 30, 0.45);

/***/ },

/***/ 8790
/*!***************************************!*\
  !*** ./src/app/core/toast.service.ts ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ToastService: () => (/* binding */ ToastService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 2260);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 5797);



const MAX_VISIBLE = 3;
/** Signals-based toast feed: the last three toasts stay visible at a time. */
class ToastService {
  constructor() {
    this.nextId = 0;
    this.list = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.signal)([], /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "list"
    }] : /* istanbul ignore next */[]));
    this.list$ = new rxjs__WEBPACK_IMPORTED_MODULE_2__.BehaviorSubject([]);
    /** Observable mirror kept alive for components that subscribe (toaster). */
    this.toasts$ = this.list$.asObservable();
    /** How many toasts are currently on screen. */
    this.count = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.computed)(() => this.list().length, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "count"
    }] : /* istanbul ignore next */[]));
  }
  error(message) {
    this.list.update(current => [...current, {
      id: ++this.nextId,
      message
    }].slice(-MAX_VISIBLE));
    this.list$.next(this.list());
  }
  dismiss(id) {
    this.list.update(current => current.filter(toast => toast.id !== id));
    this.list$.next(this.list());
  }
  static {
    this.ɵfac = function ToastService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ToastService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: ToastService,
      factory: ToastService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 7213
/*!*************************************!*\
  !*** ./src/app/data/brand-icons.ts ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BRAND_ICON_PATHS: () => (/* binding */ BRAND_ICON_PATHS)
/* harmony export */ });
const BRAND_ICON_PATHS = {
  angular: 'M16.712 17.711H7.288l-1.204 2.916L12 24l5.916-3.373-1.204-2.916ZM14.692 0l7.832 16.855.814-12.856L14.692 0ZM9.308 0 .662 3.999l.814 12.856L9.308 0Zm-.405 13.93h6.198L12 6.396 8.903 13.93Z',
  typescript: 'M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z',
  javascript: 'M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z',
  rxjs: 'M7.402 2.343c-2.224.984-3.615 2.583-4.4 3.747-.852 1.268-1.184 2.319-1.184 2.328-.002.036.005-.017 0 .019-.246.7-.473 1.798-.473 1.807-.265 1.344-.142 2.593-.142 2.612l.029.246a9.58 9.58 0 01.132-1.012c.019-.133.37-2.016 1.694-3.511.142-.218 1.675-2.233 4.495-2.233.606 0 1.24.094 1.874.283h.019c.038.01.87.313 1.173.464.284.142.786.36.795.36h.02c2.715 1.325 5.062 1.75 5.081 1.76.672.114 1.278.17 1.817.17 1.079 0 1.855-.236 2.262-.69.237-.26.307-.559.293-.814.019-.985-.785-2.044-1.467-2.754a10.868 10.868 0 00-1.542-1.344c-2.044-1.514-4.23-2.28-6.52-2.28-2.347.009-3.937.832-3.956.842zm7.419 2.659c.284 0 .511.227.511.51a.509.509 0 01-.511.512.509.509 0 01-.511-.511c0-.284.227-.511.511-.511zm-6.605-1.94c.075 0 .123.019.142.019l3.227 1.003-.123.255-1.543-.482c-.548-.17-1.12-.351-1.656-.52-.01 0-.028-.01-.047-.01-.02 0-.048 0-.067.01-.293.075-1.097.359-1.334.785a.481.481 0 00-.038.378c0 .01.17.54.596 1.088l2.14-.104 1.428-.066-.142.293-3.549.17c-.53-.643-.738-1.286-.738-1.286C6.181 3.554 8.083 3.07 8.083 3.07c.045-.001.09-.006.133-.01zm11.223 15.747c2.177-.946 3.104-2.584 3.104-2.584 2.035-2.772 1.344-5.697 1.344-5.697-1.296 2.82-2.48 3.596-2.48 3.596 3.19-4.854.02-7.788.02-7.788C22.723 9.1 21 12.468 21 12.468c-1.448 3.048-3.502 4.136-3.502 4.136 2.29.426 3.975-1.117 3.975-1.117-3.284 3.549-6.842 3.379-6.842 3.379 1.495 1.675 3.738 1.533 3.738 1.533-2.934.69-5.688-.284-7.95-2.167-.425-.35-.832-.73-1.21-1.136-.144-.15-.28-.31-.417-.464-.047 1.751 1.779 3.379 1.779 3.379-2.29-.947-3.34-3-3.34-3s-1.543-2.631-.426-5.631c1.107-2.962 4.419-3.626 4.504-3.645-.251-.117-.644-.292-.814-.367-.293-.142-1.145-.455-1.145-.455a6.397 6.397 0 00-1.798-.274c-2.792 0-4.277 2.11-4.277 2.11-1.316 1.477-1.628 3.388-1.628 3.388-.37 1.827.028 3.748.028 3.748s.038.151.048.217c.303.72.69 1.43 1.145 2.101 2.46 3.672 6.454 4.94 6.454 4.94 5.914 2.006 9.955-.946 9.955-.946 3.72-2.555 4.467-5.508 4.467-5.508-3.01 2.338-4.306 2.12-4.306 2.12zM1.307 14.948a12.545 12.545 0 01-.36-1.78c-.01-.098-.025-.207-.037-.302 0 0-.133-1.287.151-2.697 0 0 .01-.038.02-.095.036-.203.093-.407.132-.577.085-.37.208-.814.33-1.174 0 0 1.307-4.287 5.726-6.245 0 0 1.524-.805 3.823-.862-.162-.16-.349-.329-.51-.435-1.08-.72-2.688-.956-3.663.057-.293.303-.54.634-.814.937-.312.34-.69.624-1.126.785-.378.142-.757.114-1.145.18-.397.066-.804.208-1.126.464-.35.284-.492.662-.53 1.097-.038.341-.028.691-.047 1.032-.048 1.003-.37 1.287-1.089 1.845-.303.227-.558.53-.747.852-.568 1.003.34 2.044.388 3.057.01.208-.01.416-.085.615-.076.217-.228.36-.35.54-.171.236-.285.52-.237.813.047.293.199.568.34.823.275.455.616.862.975 1.25.012.016.038.04.054.052l-.073-.232z',
  html5: 'M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z',
  css: 'M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63',
  sass: 'M12 0c6.627 0 12 5.373 12 12s-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0zM9.615 15.998c.175.645.156 1.248-.024 1.792l-.065.18c-.024.061-.052.12-.078.176-.14.29-.326.56-.555.81-.698.759-1.672 1.047-2.09.805-.45-.262-.226-1.335.584-2.19.871-.918 2.12-1.509 2.12-1.509v-.003l.108-.061zm9.911-10.861c-.542-2.133-4.077-2.834-7.422-1.645-1.989.707-4.144 1.818-5.693 3.267C4.568 8.48 4.275 9.98 4.396 10.607c.427 2.211 3.457 3.657 4.703 4.73v.006c-.367.18-3.056 1.529-3.686 2.925-.675 1.47.105 2.521.615 2.655 1.575.436 3.195-.36 4.065-1.649.84-1.261.766-2.881.404-3.676.496-.135 1.08-.195 1.83-.104 2.101.24 2.521 1.56 2.43 2.1-.09.539-.523.854-.674.944-.15.091-.195.12-.181.181.015.09.091.09.21.075.165-.03 1.096-.45 1.141-1.471.045-1.29-1.186-2.729-3.375-2.7-.9.016-1.471.091-1.875.256-.03-.045-.061-.075-.105-.105-1.35-1.455-3.855-2.475-3.75-4.41.03-.705.285-2.564 4.8-4.814 3.705-1.846 6.661-1.335 7.171-.21.733 1.604-1.576 4.59-5.431 5.024-1.47.165-2.235-.404-2.431-.615-.209-.225-.239-.24-.314-.194-.12.06-.045.255 0 .375.12.3.585.825 1.396 1.095.704.225 2.43.359 4.5-.45 2.324-.899 4.139-3.405 3.614-5.505l.073.067z',
  tailwind: 'M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z',
  bootstrap: 'M11.77 11.24H9.956V8.202h2.152c1.17 0 1.834.522 1.834 1.466 0 1.008-.773 1.572-2.174 1.572zm.324 1.206H9.957v3.348h2.231c1.459 0 2.232-.585 2.232-1.685s-.795-1.663-2.326-1.663zM24 11.39v1.218c-1.128.108-1.817.944-2.226 2.268-.407 1.319-.463 2.937-.42 4.186.045 1.3-.968 2.5-2.337 2.5H4.985c-1.37 0-2.383-1.2-2.337-2.5.043-1.249-.013-2.867-.42-4.186-.41-1.324-1.1-2.16-2.228-2.268V11.39c1.128-.108 1.819-.944 2.227-2.268.408-1.319.464-2.937.42-4.186-.045-1.3.968-2.5 2.338-2.5h14.032c1.37 0 2.382 1.2 2.337 2.5-.043 1.249.013 2.867.42 4.186.409 1.324 1.098 2.16 2.226 2.268zm-7.927 2.817c0-1.354-.953-2.333-2.368-2.488v-.057c1.04-.169 1.856-1.135 1.856-2.213 0-1.537-1.213-2.538-3.062-2.538h-4.16v10.172h4.181c2.218 0 3.553-1.086 3.553-2.876z',
  jquery: 'M1.525 5.87c-2.126 3.054-1.862 7.026-.237 10.269.037.079.078.154.118.229.023.052.049.1.077.15.013.027.031.056.047.082.026.052.054.102.081.152l.157.266c.03.049.057.097.09.146.056.094.12.187.178.281.026.04.05.078.079.117a6.368 6.368 0 00.31.445c.078.107.156.211.24.315.027.038.058.076.086.115l.22.269c.028.03.055.067.084.099.098.118.202.233.306.35l.005.006a3.134 3.134 0 00.425.44c.08.083.16.165.245.245l.101.097c.111.105.223.209.34.309.002 0 .003.002.005.003l.057.05c.102.089.205.178.31.26l.125.105c.085.068.174.133.26.2l.137.105c.093.07.192.139.287.207.035.025.07.05.106.073l.03.023.28.185.12.08c.148.094.294.184.44.272.041.02.084.044.123.068.108.062.22.125.329.183.06.034.122.063.184.094.075.042.153.083.234.125a.324.324 0 01.056.023c.033.015.064.031.096.047.12.06.245.118.375.175.024.01.05.02.076.034.144.063.289.123.438.182.034.01.07.027.105.04.135.051.274.103.411.152l.05.018c.154.052.305.102.46.15.036.01.073.023.111.033.16.048.314.105.474.137 10.273 1.872 13.258-6.177 13.258-6.177-2.508 3.266-6.958 4.127-11.174 3.169-.156-.036-.312-.086-.47-.132a13.539 13.539 0 01-.567-.182l-.062-.024c-.136-.046-.267-.097-.4-.148a1.615 1.615 0 00-.11-.04c-.148-.06-.29-.121-.433-.184-.031-.01-.057-.024-.088-.036a23.44 23.44 0 01-.362-.17 1.485 1.485 0 01-.106-.052c-.094-.044-.188-.095-.28-.143a3.947 3.947 0 01-.187-.096c-.114-.06-.227-.125-.34-.187-.034-.024-.073-.044-.112-.066a15.922 15.922 0 01-.439-.27 2.107 2.107 0 01-.118-.078 6.01 6.01 0 01-.312-.207c-.035-.023-.067-.048-.103-.073a9.553 9.553 0 01-.295-.212c-.042-.034-.087-.066-.132-.1-.088-.07-.177-.135-.265-.208l-.118-.095a10.593 10.593 0 01-.335-.28.258.258 0 00-.037-.031l-.347-.316-.1-.094c-.082-.084-.166-.164-.25-.246l-.098-.1a9.081 9.081 0 01-.309-.323l-.015-.016c-.106-.116-.21-.235-.313-.355-.027-.03-.053-.064-.08-.097l-.227-.277a21.275 21.275 0 01-.34-.449C2.152 11.79 1.306 7.384 3.177 3.771m4.943-.473c-1.54 2.211-1.454 5.169-.254 7.508a9.111 9.111 0 00.678 1.133c.23.33.484.721.793.988.107.122.223.24.344.36l.09.09c.114.11.232.217.35.325l.016.013a9.867 9.867 0 00.414.342c.034.023.063.05.096.073.14.108.282.212.428.316l.015.009c.062.045.128.086.198.13.028.018.06.042.09.06.106.068.21.132.318.197.017.007.032.016.048.023.09.055.188.108.282.157.033.02.065.035.1.054.066.033.132.068.197.102l.032.014c.135.067.273.129.408.19.034.014.063.025.092.039.111.048.224.094.336.137.05.017.097.037.144.052.102.038.21.073.31.108l.14.045c.147.045.295.104.449.13C22.164 17.206 24 11.098 24 11.098c-1.653 2.38-4.852 3.513-8.261 2.628a8.04 8.04 0 01-.449-.13c-.048-.014-.09-.029-.136-.043-.104-.036-.211-.07-.312-.109l-.144-.054c-.113-.045-.227-.087-.336-.135-.034-.015-.065-.025-.091-.04-.14-.063-.281-.125-.418-.192l-.206-.107-.119-.06a5.673 5.673 0 01-.265-.15.62.62 0 01-.062-.035c-.106-.066-.217-.13-.318-.198-.034-.019-.065-.042-.097-.062l-.208-.136c-.144-.1-.285-.208-.428-.313-.032-.029-.063-.053-.094-.079-1.499-1.178-2.681-2.79-3.242-4.613-.59-1.897-.46-4.023.56-5.75m4.292-.147c-.909 1.334-.996 2.99-.37 4.46.665 1.563 2.024 2.79 3.608 3.37.065.025.128.046.196.07l.088.027c.092.03.185.063.28.084 4.381.845 5.567-2.25 5.886-2.704-1.043 1.498-2.792 1.857-4.938 1.335a4.85 4.85 0 01-.516-.16 6.352 6.352 0 01-.618-.254 6.53 6.53 0 01-1.082-.66c-1.922-1.457-3.113-4.236-1.859-6.5',
  firebase: 'M19.455 8.369c-.538-.748-1.778-2.285-3.681-4.569-.826-.991-1.535-1.832-1.884-2.245a146 146 0 0 0-.488-.576l-.207-.245-.113-.133-.022-.032-.01-.005L12.57 0l-.609.488c-1.555 1.246-2.828 2.851-3.681 4.64-.523 1.064-.864 2.105-1.043 3.176-.047.241-.088.489-.121.738-.209-.017-.421-.028-.632-.033-.018-.001-.035-.002-.059-.003a7.46 7.46 0 0 0-2.28.274l-.317.089-.163.286c-.765 1.342-1.198 2.869-1.252 4.416-.07 2.01.477 3.954 1.583 5.625 1.082 1.633 2.61 2.882 4.42 3.611l.236.095.071.025.003-.001a9.59 9.59 0 0 0 2.941.568q.171.006.342.006c1.273 0 2.513-.249 3.69-.742l.008.004.313-.145a9.63 9.63 0 0 0 3.927-3.335c1.01-1.49 1.577-3.234 1.641-5.042.075-2.161-.643-4.304-2.133-6.371m-7.083 6.695c.328 1.244.264 2.44-.191 3.558-1.135-1.12-1.967-2.352-2.475-3.665-.543-1.404-.87-2.74-.974-3.975.48.157.922.366 1.315.622 1.132.737 1.914 1.902 2.325 3.461zm.207 6.022c.482.368.99.712 1.513 1.028-.771.21-1.565.302-2.369.273a8 8 0 0 1-.373-.022c.458-.394.869-.823 1.228-1.279zm1.347-6.431c-.516-1.957-1.527-3.437-3.002-4.398-.647-.421-1.385-.741-2.194-.95.011-.134.026-.268.043-.4.014-.113.03-.216.046-.313.133-.689.332-1.37.589-2.025.099-.25.206-.499.321-.74l.004-.008c.177-.358.376-.719.61-1.105l.092-.152-.003-.001c.544-.851 1.197-1.627 1.942-2.311l.288.341c.672.796 1.304 1.548 1.878 2.237 1.291 1.549 2.966 3.583 3.612 4.48 1.277 1.771 1.893 3.579 1.83 5.375-.049 1.395-.461 2.755-1.195 3.933-.694 1.116-1.661 2.05-2.8 2.708-.636-.318-1.559-.839-2.539-1.599.79-1.575.952-3.28.479-5.072zm-2.575 5.397c-.725.939-1.587 1.55-2.09 1.856-.081-.029-.163-.06-.243-.093l-.065-.026c-1.49-.616-2.747-1.656-3.635-3.01-.907-1.384-1.356-2.993-1.298-4.653.041-1.19.338-2.327.882-3.379.316-.07.638-.114.96-.131l.084-.002c.162-.003.324-.003.478 0 .227.011.454.035.677.07.073 1.513.445 3.145 1.105 4.852.637 1.644 1.694 3.162 3.144 4.515z',
  git: 'M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z',
  json: 'M12.043 23.968c.479-.004.953-.029 1.426-.094a11.805 11.805 0 003.146-.863 12.404 12.404 0 003.793-2.542 11.977 11.977 0 002.44-3.427 11.794 11.794 0 001.02-3.476c.149-1.16.135-2.346-.045-3.499a11.96 11.96 0 00-.793-2.788 11.197 11.197 0 00-.854-1.617c-1.168-1.837-2.861-3.314-4.81-4.3a12.835 12.835 0 00-2.172-.87h-.005c.119.063.24.132.345.201.12.074.239.146.351.225a8.93 8.93 0 011.559 1.33c1.063 1.145 1.797 2.548 2.218 4.041.284.982.434 1.998.495 3.017.044.743.044 1.491-.047 2.229-.149 1.27-.554 2.51-1.228 3.596a7.475 7.475 0 01-1.903 2.084c-1.244.928-2.877 1.482-4.436 1.114a3.916 3.916 0 01-.748-.258 4.692 4.692 0 01-.779-.45 6.08 6.08 0 01-1.244-1.105 6.507 6.507 0 01-1.049-1.747 7.366 7.366 0 01-.494-2.54c-.03-1.273.225-2.553.854-3.67a6.43 6.43 0 011.663-1.918c.225-.178.464-.333.704-.479l.016-.007a5.121 5.121 0 00-1.441-.12 4.963 4.963 0 00-1.228.24c-.359.12-.704.27-1.019.45a6.146 6.146 0 00-.733.494c-.211.18-.42.36-.615.555-1.123 1.153-1.768 2.682-2.022 4.256-.15.973-.15 1.96-.091 2.95.105 1.395.391 2.787.945 4.062a8.518 8.518 0 001.348 2.173 8.14 8.14 0 003.132 2.23 7.934 7.934 0 002.113.54c.074.015.149.015.209.015zm-2.934-.398a4.102 4.102 0 01-.45-.228 8.5 8.5 0 01-2.038-1.534c-1.094-1.137-1.827-2.566-2.247-4.08a15.184 15.184 0 01-.495-3.172 12.14 12.14 0 01.046-2.082c.135-1.257.495-2.501 1.124-3.58a6.889 6.889 0 011.783-2.053 6.23 6.23 0 011.633-.9 5.363 5.363 0 013.522-.045c.029 0 .029 0 .045.03.015.015.045.015.06.03.045.016.104.045.165.074.239.12.479.271.704.42a6.294 6.294 0 012.097 2.502c.42.914.615 1.934.631 2.938.014 1.079-.18 2.157-.645 3.146a6.42 6.42 0 01-2.638 2.832c.09.03.18.045.271.075.225.044.449.074.688.074 1.468.045 2.892-.66 3.94-1.647.195-.18.375-.375.54-.585.225-.27.435-.54.614-.823.239-.375.435-.75.614-1.154a8.112 8.112 0 00.509-1.664c.196-1.004.211-2.022.149-3.026-.135-2.022-.673-4.045-1.842-5.724a9.054 9.054 0 00-.555-.719 9.868 9.868 0 00-1.063-1.034 8.477 8.477 0 00-1.363-.915 9.927 9.927 0 00-1.692-.598l-.3-.06c-.209-.03-.42-.044-.634-.06a8.453 8.453 0 00-1.015.016c-.704.045-1.412.16-2.112.337C5.799 1.227 2.863 3.566 1.3 6.67A11.834 11.834 0 00.238 9.801a11.81 11.81 0 00-.104 3.775c.12 1.02.374 2.023.778 2.977.227.57.511 1.124.825 1.648 1.094 1.783 2.683 3.236 4.51 4.24.688.39 1.408.69 2.157.944.226.074.45.15.689.21z'
};

/***/ },

/***/ 3705
/*!****************************************!*\
  !*** ./src/app/data/portfolio.data.ts ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ABOUT: () => (/* binding */ ABOUT),
/* harmony export */   EXPERIENCE: () => (/* binding */ EXPERIENCE),
/* harmony export */   FEATURED_PROJECT: () => (/* binding */ FEATURED_PROJECT),
/* harmony export */   PROFILE: () => (/* binding */ PROFILE),
/* harmony export */   PROJECTS: () => (/* binding */ PROJECTS),
/* harmony export */   SKILLS: () => (/* binding */ SKILLS)
/* harmony export */ });
// All content comes from Abdelrhman's CV; project descriptions also draw on the
// live deployments linked from it.
const PROFILE = {
  fullName: 'Abdelrhman Yasser Ibrahim',
  displayName: 'Abdelrhman Yasser',
  initials: 'AY',
  role: 'Front End Developer',
  tagline: 'Building dynamic, user-friendly web applications with Angular, TypeScript & RxJS.',
  stack: ['Angular', 'TypeScript', 'RxJS'],
  location: 'Giza, Egypt',
  languages: ['Arabic', 'English'],
  email: 'abdelrhmanyasser77@gmail.com',
  phones: [{
    label: '+20 112 847 9486',
    href: 'tel:+201128479486'
  }, {
    label: '+20 106 789 5230',
    href: 'tel:+201067895230'
  }],
  resume: {
    label: 'My Resume',
    href: 'assets/Abdelrhman-Yasser-Ibrahim-Resume.pdf'
  },
  socials: [{
    label: 'GitHub',
    href: 'https://github.com/Abdelrhman313'
  }, {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/abdelrhman-yasser-0650421b2/'
  }, {
    label: 'Behance',
    href: 'https://www.behance.net/AbdelrhmanYasser'
  }]
};
const ABOUT = {
  lead: [{
    text: "I'm a "
  }, {
    text: 'frontend developer',
    mark: true
  }, {
    text: ' with 4+ years of experience building and optimizing web applications. I specialize in Angular — creating dynamic, user-friendly interfaces that enhance user experience and engagement, on a deep understanding of JavaScript, HTML and CSS.'
  }],
  current: 'Currently a Frontend Developer at RETM in Riyadh, Saudi Arabia — building Angular and Angular Material interfaces, REST API integrations and RxJS-powered data flows.',
  builtOn: [{
    text: 'Built on '
  }, {
    text: '4+ years of frontend craft',
    mark: true
  }, {
    text: ', '
  }, {
    text: 'a 5-star freelance rating',
    mark: true
  }, {
    text: ', and a '
  }, {
    text: 'Bachelor of Software Engineering',
    mark: true
  }, {
    text: ' — with high-quality, maintainable code as the standard.'
  }],
  outro: 'Based in Giza, Egypt — working in Arabic and English.'
};
const EXPERIENCE = [{
  role: 'Frontend Developer',
  company: 'RETM',
  companyUrl: 'https://retm.com.sa/',
  location: 'Riyadh, Saudi Arabia',
  period: 'Apr 2023 – Present',
  accent: '#d7733f',
  summary: 'Building application UI in Angular and Angular Material — from forms and validation to REST API integration and RxJS-driven communication between client and server.',
  tags: ['Active', 'Angular', 'RxJS', 'REST APIs'],
  highlights: ['Build UI with HTML5, CSS3, TypeScript, JavaScript, Angular and Angular Material', 'Make REST API calls through Angular services and HTTP requests', 'Work across Angular forms and validation, modules, components and directives', 'Implement RxJS to handle asynchronous request and response communication between client and server for a better user experience']
}, {
  role: 'Frontend Developer',
  company: 'Flexi International e-School',
  companyUrl: 'https://flexiacademy.com/',
  location: 'Florida, USA',
  period: 'Feb 2023 – Apr 2023',
  accent: '#60a5fa',
  summary: 'Optimized user interaction workflows and refined UI/UX components together with the design team.',
  tags: ['EdTech', 'UI/UX', 'Performance'],
  highlights: ['Optimized user interaction workflows, increasing overall system performance', 'Collaborated with designers to enhance UI/UX components, raising user satisfaction']
}, {
  role: 'Frontend Developer',
  company: 'Codeikoo Software',
  companyUrl: 'https://codeikoo.com/home',
  location: 'Saudi Arabia',
  period: 'Oct 2022 – Mar 2023',
  accent: '#f0a500',
  summary: 'Built Angular web components and custom directives for a more modular codebase, and helped raise code quality through reviews and mentoring.',
  tags: ['Angular', 'Components', 'Code Review', 'Mentoring'],
  highlights: ['Created web components using Angular', 'Developed custom directives and components, enhancing modularity and reducing future development time', 'Spearheaded code reviews and mentoring sessions, increasing code quality and team efficiency']
}, {
  role: 'Frontend Developer',
  company: 'Semicolon Ltd',
  companyUrl: 'https://semicolon-ltd.com/',
  location: 'Cairo, Egypt',
  period: 'Aug 2022 – Oct 2022',
  accent: '#52b788',
  summary: 'Contributed to Angular web component development, testing and troubleshooting, and project documentation.',
  tags: ['Angular', 'Testing', 'Documentation'],
  highlights: ['Assisted in developing Angular web components, contributing to faster module loading times', 'Conducted thorough testing and troubleshooting of web applications, decreasing reported bugs', 'Created comprehensive documentation for future project references, improving onboarding efficiency']
}, {
  role: 'Frontend Developer',
  company: 'Nafezly · Mostaql',
  companyUrl: 'https://nafezly.com/u/Abdelrhman_Yasser',
  location: 'Freelance',
  period: 'Jul 2020 – Present',
  accent: '#a685ff',
  summary: 'Freelance frontend work for clients on Nafezly and Mostaql — designing and building small-scale web applications.',
  tags: ['Active', 'Freelance', 'Responsive', '5-Star Rating'],
  highlights: ['Designed and built small-scale web applications for clients, earning a 5-star average rating', 'Enhanced client websites with responsive design techniques']
}];
const ANGULAR = {
  label: 'Angular',
  color: '#e1956e'
};
const ANGULAR_MATERIAL = {
  label: 'Angular Material',
  color: '#e1956e'
};
const NG_BOOTSTRAP = {
  label: 'ng-bootstrap',
  color: '#e1956e'
};
const FIREBASE = {
  label: 'Firebase',
  color: '#52b788'
};
const TAILWIND = {
  label: 'Tailwind CSS',
  color: '#52b788'
};
const BOOTSTRAP = {
  label: 'Bootstrap',
  color: '#52b788'
};
const JQUERY = {
  label: 'jQuery',
  color: '#52b788'
};
const HTML = {
  label: 'HTML',
  color: '#60a5fa'
};
const CSS = {
  label: 'CSS',
  color: '#60a5fa'
};
const JS = {
  label: 'JavaScript',
  color: '#60a5fa'
};
const shot = slug => ({
  image: `assets/images/projects/${slug}.webp`,
  thumb: `assets/images/projects/thumbs/${slug}.webp`
});
const FEATURED_PROJECT = {
  slug: 'tameer-cloud',
  title: 'Tameer Cloud Dashboard',
  summary: 'Dashboard for the Tameer platform for engineering consultancy.',
  description: 'Tameer Cloud is the dashboard of the Tameer platform for engineering consultancy — built in Angular with Angular Material and ng-bootstrap components, with sign-in, password recovery and the platform’s electronic services.',
  kind: 'Dashboard',
  url: 'https://tameer-cloud.vercel.app/',
  host: 'vercel.app',
  tags: [ANGULAR, ANGULAR_MATERIAL, NG_BOOTSTRAP],
  ...shot('tameer-cloud')
};
const PROJECTS = [{
  slug: 'labiek-dashboard',
  title: 'Labiek Dashboard',
  summary: 'Arabic dashboard for the Labiek technical-support services platform.',
  description: 'Arabic (RTL) dashboard for the Labiek platform for technical-support services.',
  kind: 'Dashboard',
  url: 'https://labik-dash-vkew.vercel.app/',
  host: 'vercel.app',
  tags: [ANGULAR, ANGULAR_MATERIAL, NG_BOOTSTRAP],
  ...shot('labiek-dashboard')
}, {
  slug: 'bazartk',
  title: 'Bazartk',
  summary: 'Arabic ordering platform with offers, a price calculator and a cart.',
  description: 'Arabic (RTL) ordering platform with offers, a price calculator and a shopping cart.',
  kind: 'Web App',
  url: 'https://bazartk-theta.vercel.app/',
  host: 'vercel.app',
  tags: [ANGULAR, ANGULAR_MATERIAL, NG_BOOTSTRAP],
  ...shot('bazartk')
}, {
  slug: 'first-e-learning',
  title: 'First E-learning',
  summary: 'E-learning website styled with Tailwind CSS.',
  description: 'E-learning website built with HTML, CSS, JavaScript and Tailwind CSS.',
  kind: 'Website',
  url: 'https://first-e-learning.netlify.app/',
  host: 'netlify.app',
  tags: [HTML, CSS, JS, TAILWIND]
}, {
  slug: 'elite',
  title: 'Elite',
  summary: 'Bilingual website for Elite, a real-estate development company.',
  description: 'Arabic/English website for Elite, a real-estate development company.',
  kind: 'Website',
  url: 'https://elite-kohl.vercel.app/',
  host: 'vercel.app',
  tags: [ANGULAR, HTML, CSS],
  ...shot('elite')
}, {
  slug: 'daily-notes',
  title: 'Daily Notes App',
  summary: 'A daily notes app powered by Firebase.',
  description: 'Daily notes app built with Angular and Firebase.',
  kind: 'Web App',
  url: 'https://daily-notes-e716f.web.app/',
  host: 'web.app',
  tags: [ANGULAR, FIREBASE],
  ...shot('daily-notes')
}, {
  slug: 'market-app',
  title: 'Market App',
  summary: 'Grocery market storefront with product listings and a cart.',
  description: 'Grocery market storefront with product listings, accounts and a cart, built with Angular and Firebase.',
  kind: 'Web App',
  url: 'https://market-c6f9f.web.app/',
  host: 'web.app',
  tags: [ANGULAR, FIREBASE],
  ...shot('market-app')
}, {
  slug: 'creative-agency',
  title: 'Creative Agency',
  summary: 'Website for a creative digital agency.',
  description: 'Website for a creative digital agency.',
  kind: 'Website',
  url: 'https://creative-agancy-2.netlify.app/',
  host: 'netlify.app',
  tags: [HTML, CSS, JS, JQUERY, BOOTSTRAP],
  ...shot('creative-agency')
}, {
  slug: 'landing-page',
  title: 'Landing Page',
  summary: 'Landing page for Consulto, a consulting and finance theme.',
  description: 'Landing page for Consulto, a consulting and finance theme.',
  kind: 'Landing Page',
  url: 'https://consulto-themr-simulation.netlify.app/',
  host: 'netlify.app',
  tags: [HTML, CSS, JS, BOOTSTRAP],
  ...shot('landing-page')
}, {
  slug: 'construction',
  title: 'Construction',
  summary: 'Website for a construction company.',
  description: 'Website for a construction company.',
  kind: 'Website',
  url: 'https://consstruction-site.netlify.app/',
  host: 'netlify.app',
  tags: [HTML, CSS, JS, JQUERY, BOOTSTRAP],
  ...shot('construction')
}, {
  slug: 'charity',
  title: 'Charity',
  summary: 'Website for a charity fund and its donation campaigns.',
  description: 'Website for a charity fund and its donation campaigns.',
  kind: 'Website',
  url: 'https://charity-site.netlify.app/',
  host: 'netlify.app',
  tags: [HTML, CSS, JS, JQUERY, BOOTSTRAP],
  ...shot('charity')
}, {
  slug: 'italian-restaurant',
  title: 'Italian Restaurant',
  summary: 'Website for an Italian restaurant.',
  description: 'Website for an Italian restaurant.',
  kind: 'Website',
  url: 'https://italen-food.netlify.app/',
  host: 'netlify.app',
  tags: [HTML, CSS, JS, JQUERY, BOOTSTRAP]
}, {
  slug: 'sportively',
  title: 'Sportively',
  summary: 'Website for an international sporting club.',
  description: 'Website for an international sporting club.',
  kind: 'Website',
  url: 'https://sport-club.netlify.app/',
  host: 'netlify.app',
  tags: [HTML, CSS, JS],
  ...shot('sportively')
}];
const SKILLS = [{
  name: 'Angular',
  ring: 'inner',
  icon: 'angular',
  color: '#dd0031'
}, {
  name: 'TypeScript',
  ring: 'inner',
  icon: 'typescript',
  color: '#3178c6'
}, {
  name: 'JavaScript',
  ring: 'inner',
  icon: 'javascript',
  color: '#f7df1e'
}, {
  name: 'RxJS',
  ring: 'inner',
  icon: 'rxjs',
  color: '#e535ab'
}, {
  name: 'Angular Material',
  ring: 'inner',
  abbr: 'AM',
  color: '#e1956e'
}, {
  name: 'HTML5',
  ring: 'outer',
  icon: 'html5',
  color: '#e34f26'
}, {
  name: 'CSS',
  ring: 'outer',
  icon: 'css',
  color: '#2965f1'
}, {
  name: 'Sass',
  ring: 'outer',
  icon: 'sass',
  color: '#cc6699'
}, {
  name: 'Tailwind CSS',
  ring: 'outer',
  icon: 'tailwind',
  color: '#38bdf8'
}, {
  name: 'Bootstrap',
  ring: 'outer',
  icon: 'bootstrap',
  color: '#8c6ad6'
}, {
  name: 'jQuery',
  ring: 'outer',
  icon: 'jquery',
  color: '#3b9ae1'
}, {
  name: 'Firebase',
  ring: 'outer',
  icon: 'firebase',
  color: '#ffca28'
}, {
  name: 'Git / GitHub',
  ring: 'outer',
  icon: 'git',
  color: '#f05033'
}, {
  name: 'JSON',
  ring: 'outer',
  icon: 'json',
  color: '#f5f0e8'
}, {
  name: 'Agile',
  ring: 'outer',
  abbr: 'AG',
  color: '#60a5fa'
}];

/***/ },

/***/ 642
/*!*************************************!*\
  !*** ./src/app/data/site.config.ts ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SITE_CONFIG: () => (/* binding */ SITE_CONFIG)
/* harmony export */ });
const SITE_CONFIG = {
  /**
   * Spline scene behind the hero robot (the same public scene the reference embeds).
   * Swap in your own exported scene URL to change it.
   */
  splineScene: 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode',
  /**
   * Optional form endpoint (e.g. Formspree) that accepts a JSON POST of { name, email, message }.
   * While empty, the contact form opens the visitor's email app with the message pre-filled.
   */
  contactEndpoint: ''
};

/***/ },

/***/ 4723
/*!*****************************************************************!*\
  !*** ./src/app/layout/custom-cursor/custom-cursor.component.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CustomCursorComponent: () => (/* binding */ CustomCursorComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../core/gsap */ 653);
/* harmony import */ var _core_media_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/media.service */ 6657);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 6124);




const _c0 = ["cursor"];
const BLOB_SHAPES = ['80% 20% 20% 80% / 80% 20% 80% 20%', '20% 80% 80% 20% / 20% 80% 20% 80%', '50% 50% 20% 80% / 80% 20% 50% 50%', '20% 80% 50% 50% / 50% 50% 80% 20%', '70% 30% 80% 20% / 20% 80% 30% 70%'];
/** A morphing terracotta blob that trails the pointer; disabled on coarse pointers. */
class CustomCursorComponent {
  constructor(zone, media) {
    this.zone = zone;
    this.media = media;
    this.cursor = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('cursor', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "cursor"
    }] : /* istanbul ignore next */[]));
  }
  ngAfterViewInit() {
    if (this.media.coarsePointer) return;
    const el = this.cursor().nativeElement;
    this.zone.runOutsideAngular(() => {
      el.style.opacity = '1';
      document.documentElement.style.cursor = 'none';
      const xTo = _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.quickTo(el, 'x', {
        duration: 0.25,
        ease: 'power2.out'
      });
      const yTo = _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.quickTo(el, 'y', {
        duration: 0.25,
        ease: 'power2.out'
      });
      const move = event => {
        xTo(event.clientX);
        yTo(event.clientY);
      };
      window.addEventListener('mousemove', move);
      const morph = index => {
        _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.to(el, {
          borderRadius: BLOB_SHAPES[index],
          duration: 1,
          ease: 'sine.inOut',
          onComplete: () => morph((index + 1) % BLOB_SHAPES.length)
        });
      };
      if (!this.media.reducedMotion.matches) morph(1);
      this.cleanup = () => {
        window.removeEventListener('mousemove', move);
        _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.killTweensOf(el);
        document.documentElement.style.cursor = '';
      };
    });
  }
  ngOnDestroy() {
    this.cleanup?.();
  }
  static {
    this.ɵfac = function CustomCursorComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || CustomCursorComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_core_media_service__WEBPACK_IMPORTED_MODULE_3__.MediaService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
      type: CustomCursorComponent,
      selectors: [["app-custom-cursor"]],
      viewQuery: function CustomCursorComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuerySignal"](ctx.cursor, _c0, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryAdvance"]();
        }
      },
      decls: 2,
      vars: 0,
      consts: [["cursor", ""], ["aria-hidden", "true", 1, "cursor"]],
      template: function CustomCursorComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElement"](0, "div", 1, 0);
        }
      },
      styles: [".cursor[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  z-index: 9999;\n  width: 24px;\n  height: 24px;\n  margin-left: -12px;\n  margin-top: -12px;\n  pointer-events: none;\n  opacity: 0;\n  filter: blur(1.5px);\n  border-radius: 80% 20% 20% 80%/80% 20% 80% 20%;\n  background: radial-gradient(circle at 40% 40%, #e8895a, #c8602a);\n  box-shadow: 0 0 10px rgba(200, 96, 42, 0.5);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvbGF5b3V0L2N1c3RvbS1jdXJzb3IvY3VzdG9tLWN1cnNvci5jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ007RUFDRSxlQUFBO0VBQ0EsTUFBQTtFQUNBLE9BQUE7RUFDQSxhQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGlCQUFBO0VBQ0Esb0JBQUE7RUFDQSxVQUFBO0VBQ0EsbUJBQUE7RUFDQSw4Q0FBQTtFQUNBLGdFQUFBO0VBQ0EsMkNBQUE7QUFBUiIsInNvdXJjZXNDb250ZW50IjpbIlxuICAgICAgLmN1cnNvciB7XG4gICAgICAgIHBvc2l0aW9uOiBmaXhlZDtcbiAgICAgICAgdG9wOiAwO1xuICAgICAgICBsZWZ0OiAwO1xuICAgICAgICB6LWluZGV4OiA5OTk5O1xuICAgICAgICB3aWR0aDogMjRweDtcbiAgICAgICAgaGVpZ2h0OiAyNHB4O1xuICAgICAgICBtYXJnaW4tbGVmdDogLTEycHg7XG4gICAgICAgIG1hcmdpbi10b3A6IC0xMnB4O1xuICAgICAgICBwb2ludGVyLWV2ZW50czogbm9uZTtcbiAgICAgICAgb3BhY2l0eTogMDtcbiAgICAgICAgZmlsdGVyOiBibHVyKDEuNXB4KTtcbiAgICAgICAgYm9yZGVyLXJhZGl1czogODAlIDIwJSAyMCUgODAlIC8gODAlIDIwJSA4MCUgMjAlO1xuICAgICAgICBiYWNrZ3JvdW5kOiByYWRpYWwtZ3JhZGllbnQoY2lyY2xlIGF0IDQwJSA0MCUsICNlODg5NWEsICNjODYwMmEpO1xuICAgICAgICBib3gtc2hhZG93OiAwIDAgMTBweCByZ2JhKDIwMCwgOTYsIDQyLCAwLjUpO1xuICAgICAgfVxuICAgICJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ },

/***/ 7959
/*!*********************************************************!*\
  !*** ./src/app/layout/preloader/preloader.component.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PreloaderComponent: () => (/* binding */ PreloaderComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../core/gsap */ 653);
/* harmony import */ var _core_intro_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/intro.service */ 2943);
/* harmony import */ var _core_smooth_scroll_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../core/smooth-scroll.service */ 5897);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 6124);





const _c0 = ["root"];
const _c1 = ["ring"];
const _c2 = ["ringDash"];
const _c3 = ["monogram"];
const _c4 = ["rule"];
const _c5 = ["title"];
const _c6 = ["subtitle"];
const _c7 = ["progressRow"];
const _c8 = ["bar"];
const _c9 = ["percent"];
const TITLE = 'The Craftsman’s Journal';
const MIN_DURATION_MS = 5500;
/** First-visit curtain: plays its intro, waits for the page to load, then lifts away. */
class PreloaderComponent {
  constructor(zone, intro, smoothScroll) {
    this.zone = zone;
    this.intro = intro;
    this.smoothScroll = smoothScroll;
    this.initials = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(/* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "initials"
    }] : /* istanbul ignore next */[]));
    this.avatar = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(/* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "avatar"
    }] : /* istanbul ignore next */[]));
    this.finished = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.output)();
    this.root = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('root', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "root"
    }] : /* istanbul ignore next */[]));
    this.ring = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('ring', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "ring"
    }] : /* istanbul ignore next */[]));
    this.ringDash = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('ringDash', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "ringDash"
    }] : /* istanbul ignore next */[]));
    this.monogram = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('monogram', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "monogram"
    }] : /* istanbul ignore next */[]));
    this.rule = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('rule', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "rule"
    }] : /* istanbul ignore next */[]));
    this.title = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('title', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "title"
    }] : /* istanbul ignore next */[]));
    this.subtitle = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('subtitle', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "subtitle"
    }] : /* istanbul ignore next */[]));
    this.progressRow = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('progressRow', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "progressRow"
    }] : /* istanbul ignore next */[]));
    this.bar = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('bar', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "bar"
    }] : /* istanbul ignore next */[]));
    this.percent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('percent', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "percent"
    }] : /* istanbul ignore next */[]));
    this.destroyed = false;
  }
  ngAfterViewInit() {
    document.body.style.overflow = 'hidden';
    this.smoothScroll.stop();
    this.zone.runOutsideAngular(() => this.play());
  }
  play() {
    const ring = this.ring().nativeElement;
    const dash = this.ringDash().nativeElement;
    const monogram = this.monogram().nativeElement;
    const rule = this.rule().nativeElement;
    const title = this.title().nativeElement;
    const subtitle = this.subtitle().nativeElement;
    const row = this.progressRow().nativeElement;
    const bar = this.bar().nativeElement;
    const percent = this.percent().nativeElement;
    const loaded = new Promise(resolve => document.readyState === 'complete' ? resolve() : window.addEventListener('load', () => resolve(), {
      once: true
    }));
    const minimum = new Promise(resolve => setTimeout(resolve, MIN_DURATION_MS));
    _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.set(ring, {
      opacity: 0,
      scale: 0.8
    });
    _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.set(monogram, {
      opacity: 0,
      scale: 0.85
    });
    _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.set(rule, {
      opacity: 0,
      scaleX: 0,
      transformOrigin: 'left center'
    });
    _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.set([subtitle, row], {
      opacity: 0
    });
    _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.set(bar, {
      scaleX: 0,
      transformOrigin: 'left center'
    });
    title.innerHTML = Array.from(TITLE).map(c => `<span style="display:inline-block;opacity:0;transform:translateY(22px)">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
    _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.set(title, {
      opacity: 1
    });
    this.spin = _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.to(dash, {
      rotation: '+=360',
      duration: 3.5,
      ease: 'none',
      repeat: -1
    });
    const counter = {
      value: 0
    };
    const showCount = () => {
      percent.textContent = `${Math.round(counter.value)}%`;
    };
    const tl = _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.timeline();
    tl.to(ring, {
      opacity: 1,
      scale: 1,
      duration: 0.7,
      ease: 'power2.out'
    }, 0.3).to(monogram, {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      ease: 'power2.out'
    }, 1).to(rule, {
      opacity: 1,
      scaleX: 1,
      duration: 0.7,
      ease: 'power2.inOut'
    }, 1.6).to(title.querySelectorAll('span'), {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.04,
      ease: 'power3.out'
    }, 2.2).to(subtitle, {
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out'
    }, 3.4).to(row, {
      opacity: 1,
      duration: 0.3
    }, 3.7).to(bar, {
      scaleX: 0.45,
      duration: 1.1,
      ease: 'power2.out'
    }, 3.7).to(counter, {
      value: 45,
      duration: 1.1,
      ease: 'power2.out',
      onUpdate: showCount
    }, 3.7).to(bar, {
      scaleX: 0.88,
      duration: 2.4,
      ease: 'sine.inOut'
    }).to(counter, {
      value: 88,
      duration: 2.4,
      ease: 'sine.inOut',
      onUpdate: showCount
    }, '<').add(() => {
      Promise.all([loaded, minimum]).then(() => {
        if (!this.destroyed) this.finish(counter, showCount, [ring, monogram, rule, title, subtitle, row]);
      });
    });
    this.timeline = tl;
  }
  finish(counter, showCount, content) {
    const dash = this.ringDash().nativeElement;
    _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.to(this.bar().nativeElement, {
      scaleX: 1,
      duration: 0.5,
      ease: 'power2.in'
    });
    _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.to(counter, {
      value: 100,
      duration: 0.5,
      ease: 'power2.in',
      onUpdate: showCount,
      onComplete: () => {
        this.percent().nativeElement.textContent = '100%';
      }
    });
    // Let the dashed ring finish its turn and settle into a solid ring.
    _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.delayedCall(0.35, () => {
      this.spin?.kill();
      const rotation = Number(_core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.getProperty(dash, 'rotation'));
      _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.to(dash, {
        rotation: 360 * Math.ceil(rotation / 360),
        duration: 0.7,
        ease: 'power3.out',
        onComplete: () => {
          dash.style.borderStyle = 'solid';
        }
      });
    });
    _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.delayedCall(1, () => {
      _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.to(content, {
        opacity: 0,
        duration: 0.45,
        ease: 'power2.in',
        onComplete: () => {
          this.intro.release();
          this.smoothScroll.start();
          _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.to(this.root().nativeElement, {
            y: '-100vh',
            duration: 1,
            ease: 'power4.inOut',
            onComplete: () => {
              this.intro.complete();
              document.body.style.overflow = '';
              this.zone.run(() => this.finished.emit());
            }
          });
        }
      });
    });
  }
  ngOnDestroy() {
    this.destroyed = true;
    this.timeline?.kill();
    this.spin?.kill();
    document.body.style.overflow = '';
  }
  static {
    this.ɵfac = function PreloaderComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || PreloaderComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_intro_service__WEBPACK_IMPORTED_MODULE_3__.IntroService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_smooth_scroll_service__WEBPACK_IMPORTED_MODULE_4__.SmoothScrollService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
      type: PreloaderComponent,
      selectors: [["app-preloader"]],
      viewQuery: function PreloaderComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuerySignal"](ctx.root, _c0, 5)(ctx.ring, _c1, 5)(ctx.ringDash, _c2, 5)(ctx.monogram, _c3, 5)(ctx.rule, _c4, 5)(ctx.title, _c5, 5)(ctx.subtitle, _c6, 5)(ctx.progressRow, _c7, 5)(ctx.bar, _c8, 5)(ctx.percent, _c9, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryAdvance"](10);
        }
      },
      inputs: {
        initials: [1, "initials"],
        avatar: [1, "avatar"]
      },
      outputs: {
        finished: "finished"
      },
      decls: 27,
      vars: 2,
      consts: [["root", ""], ["ring", ""], ["ringDash", ""], ["monogram", ""], ["rule", ""], ["title", ""], ["subtitle", ""], ["progressRow", ""], ["bar", ""], ["percent", ""], ["role", "presentation", "aria-hidden", "true", 1, "preloader"], [1, "preloader__noise"], [1, "preloader__stack"], [1, "preloader__ring"], [1, "preloader__dash"], ["alt", "", 1, "preloader__avatar", 3, "src"], [1, "preloader__monogram"], [1, "preloader__rule"], [1, "preloader__title"], [1, "preloader__subtitle"], [1, "preloader__progress"], [1, "preloader__track"], [1, "preloader__bar"], [1, "preloader__percent"]],
      template: function PreloaderComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementStart"](0, "div", 10, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElement"](2, "div", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementStart"](3, "div", 12)(4, "div", 13, 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElement"](6, "div", 14, 2)(8, "img", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementStart"](9, "div", 16, 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElement"](12, "div", 17, 4)(14, "div", 18, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementStart"](16, "div", 19, 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](18, "01 \u00B7 Forging your experience");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementStart"](19, "div", 20, 7)(21, "div", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElement"](22, "div", 22, 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementStart"](24, "span", 23, 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](26, "0%");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomProperty"]("src", ctx.avatar());
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx.initials());
        }
      },
      styles: [".preloader[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 9998;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  background-color: var(--%NS%background);\n}\n.preloader__noise[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  opacity: 0.04;\n  background-image: url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\");\n}\n.preloader__stack[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 20px;\n}\n.preloader__ring[_ngcontent-%COMP%] {\n  position: relative;\n  width: 84px;\n  height: 84px;\n}\n.preloader__dash[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  border-radius: 50%;\n  border: 2px dashed var(--%NS%terracotta);\n}\n.preloader__avatar[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 6px;\n  left: 6px;\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  object-fit: cover;\n  object-position: top;\n  box-shadow: 0 0 20px rgba(200, 96, 42, 0.35);\n}\n.preloader__monogram[_ngcontent-%COMP%] {\n  font-family: \"Clash Display\", sans-serif;\n  font-size: clamp(3.5rem, 8vw, 5rem);\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  color: var(--%NS%foreground);\n}\n.preloader__rule[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 2px;\n  background: var(--%NS%terracotta);\n  box-shadow: 0 0 8px rgba(200, 96, 42, 0.5);\n}\n.preloader__title[_ngcontent-%COMP%] {\n  font-family: \"Clash Display\", sans-serif;\n  font-size: clamp(0.8rem, 1.8vw, 1rem);\n  font-weight: 600;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: rgba(245, 240, 232, 0.65);\n  opacity: 0;\n}\n.preloader__subtitle[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 0.68rem;\n  letter-spacing: 0.06em;\n  color: var(--%NS%muted-foreground);\n}\n.preloader__progress[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: min(280px, 80vw);\n  margin-top: 4px;\n}\n.preloader__track[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 2px;\n  overflow: hidden;\n  border-radius: 1px;\n  background: rgba(200, 96, 42, 0.15);\n}\n.preloader__bar[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 1px;\n  background: var(--%NS%terracotta);\n  box-shadow: 0 0 8px rgba(200, 96, 42, 0.6);\n}\n.preloader__percent[_ngcontent-%COMP%] {\n  min-width: 2.5rem;\n  text-align: right;\n  font-family: var(--%NS%font-mono);\n  font-size: 0.62rem;\n  color: var(--%NS%muted-foreground);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvbGF5b3V0L3ByZWxvYWRlci9wcmVsb2FkZXIuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxlQUFBO0VBQ0EsUUFBQTtFQUNBLGFBQUE7RUFDQSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsbUNBQUE7QUFDRjtBQUNFO0VBQ0Usa0JBQUE7RUFDQSxRQUFBO0VBQ0Esb0JBQUE7RUFDQSxhQUFBO0VBQ0EsaVVBQUE7QUFDSjtBQUVFO0VBQ0Usa0JBQUE7RUFDQSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7QUFBSjtBQUdFO0VBQ0Usa0JBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtBQURKO0FBSUU7RUFDRSxrQkFBQTtFQUNBLFFBQUE7RUFDQSxrQkFBQTtFQUNBLG9DQUFBO0FBRko7QUFLRTtFQUNFLGtCQUFBO0VBQ0EsUUFBQTtFQUNBLFNBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGtCQUFBO0VBQ0EsaUJBQUE7RUFDQSxvQkFBQTtFQUNBLDRDQUFBO0FBSEo7QUFNRTtFQUNFLHdDQUFBO0VBQ0EsbUNBQUE7RUFDQSxnQkFBQTtFQUNBLGNBQUE7RUFDQSx1QkFBQTtFQUNBLHdCQUFBO0FBSko7QUFPRTtFQUNFLFdBQUE7RUFDQSxXQUFBO0VBQ0EsNkJBQUE7RUFDQSwwQ0FBQTtBQUxKO0FBUUU7RUFDRSx3Q0FBQTtFQUNBLHFDQUFBO0VBQ0EsZ0JBQUE7RUFDQSxzQkFBQTtFQUNBLHlCQUFBO0VBQ0EsZ0NBQUE7RUFDQSxVQUFBO0FBTko7QUFTRTtFQUNFLDZCQUFBO0VBQ0Esa0JBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0FBUEo7QUFVRTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSx1QkFBQTtFQUNBLGVBQUE7QUFSSjtBQVdFO0VBQ0UsT0FBQTtFQUNBLFdBQUE7RUFDQSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0EsbUNBQUE7QUFUSjtBQVlFO0VBQ0UsV0FBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLDZCQUFBO0VBQ0EsMENBQUE7QUFWSjtBQWFFO0VBQ0UsaUJBQUE7RUFDQSxpQkFBQTtFQUNBLDZCQUFBO0VBQ0Esa0JBQUE7RUFDQSw4QkFBQTtBQVhKIiwic291cmNlc0NvbnRlbnQiOlsiLnByZWxvYWRlciB7XG4gIHBvc2l0aW9uOiBmaXhlZDtcbiAgaW5zZXQ6IDA7XG4gIHotaW5kZXg6IDk5OTg7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1iYWNrZ3JvdW5kKTtcblxuICAmX19ub2lzZSB7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIGluc2V0OiAwO1xuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICAgIG9wYWNpdHk6IDAuMDQ7XG4gICAgYmFja2dyb3VuZC1pbWFnZTogdXJsKFwiZGF0YTppbWFnZS9zdmcreG1sLCUzQ3N2ZyB2aWV3Qm94PScwIDAgMjAwIDIwMCcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyUzRSUzQ2ZpbHRlciBpZD0nbiclM0UlM0NmZVR1cmJ1bGVuY2UgdHlwZT0nZnJhY3RhbE5vaXNlJyBiYXNlRnJlcXVlbmN5PScwLjg1JyBudW1PY3RhdmVzPSc0JyBzdGl0Y2hUaWxlcz0nc3RpdGNoJy8lM0UlM0MvZmlsdGVyJTNFJTNDcmVjdCB3aWR0aD0nMTAwJTI1JyBoZWlnaHQ9JzEwMCUyNScgZmlsdGVyPSd1cmwoJTIzbiknIG9wYWNpdHk9JzEnLyUzRSUzQy9zdmclM0VcIik7XG4gIH1cblxuICAmX19zdGFjayB7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGdhcDogMjBweDtcbiAgfVxuXG4gICZfX3Jpbmcge1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICB3aWR0aDogODRweDtcbiAgICBoZWlnaHQ6IDg0cHg7XG4gIH1cblxuICAmX19kYXNoIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgaW5zZXQ6IDA7XG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xuICAgIGJvcmRlcjogMnB4IGRhc2hlZCB2YXIoLS10ZXJyYWNvdHRhKTtcbiAgfVxuXG4gICZfX2F2YXRhciB7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHRvcDogNnB4O1xuICAgIGxlZnQ6IDZweDtcbiAgICB3aWR0aDogNzJweDtcbiAgICBoZWlnaHQ6IDcycHg7XG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xuICAgIG9iamVjdC1maXQ6IGNvdmVyO1xuICAgIG9iamVjdC1wb3NpdGlvbjogdG9wO1xuICAgIGJveC1zaGFkb3c6IDAgMCAyMHB4IHJnYmEoMjAwLCA5NiwgNDIsIDAuMzUpO1xuICB9XG5cbiAgJl9fbW9ub2dyYW0ge1xuICAgIGZvbnQtZmFtaWx5OiAnQ2xhc2ggRGlzcGxheScsIHNhbnMtc2VyaWY7XG4gICAgZm9udC1zaXplOiBjbGFtcCgzLjVyZW0sIDh2dywgNXJlbSk7XG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgICBsaW5lLWhlaWdodDogMTtcbiAgICBsZXR0ZXItc3BhY2luZzogLTAuMDJlbTtcbiAgICBjb2xvcjogdmFyKC0tZm9yZWdyb3VuZCk7XG4gIH1cblxuICAmX19ydWxlIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBoZWlnaHQ6IDJweDtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS10ZXJyYWNvdHRhKTtcbiAgICBib3gtc2hhZG93OiAwIDAgOHB4IHJnYmEoMjAwLCA5NiwgNDIsIDAuNSk7XG4gIH1cblxuICAmX190aXRsZSB7XG4gICAgZm9udC1mYW1pbHk6ICdDbGFzaCBEaXNwbGF5Jywgc2Fucy1zZXJpZjtcbiAgICBmb250LXNpemU6IGNsYW1wKDAuOHJlbSwgMS44dncsIDFyZW0pO1xuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuMTJlbTtcbiAgICB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlO1xuICAgIGNvbG9yOiByZ2JhKDI0NSwgMjQwLCAyMzIsIDAuNjUpO1xuICAgIG9wYWNpdHk6IDA7XG4gIH1cblxuICAmX19zdWJ0aXRsZSB7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtbW9ubyk7XG4gICAgZm9udC1zaXplOiAwLjY4cmVtO1xuICAgIGxldHRlci1zcGFjaW5nOiAwLjA2ZW07XG4gICAgY29sb3I6IHZhcigtLW11dGVkLWZvcmVncm91bmQpO1xuICB9XG5cbiAgJl9fcHJvZ3Jlc3Mge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBnYXA6IDEycHg7XG4gICAgd2lkdGg6IG1pbigyODBweCwgODB2dyk7XG4gICAgbWFyZ2luLXRvcDogNHB4O1xuICB9XG5cbiAgJl9fdHJhY2sge1xuICAgIGZsZXg6IDE7XG4gICAgaGVpZ2h0OiAycHg7XG4gICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICBib3JkZXItcmFkaXVzOiAxcHg7XG4gICAgYmFja2dyb3VuZDogcmdiYSgyMDAsIDk2LCA0MiwgMC4xNSk7XG4gIH1cblxuICAmX19iYXIge1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIGhlaWdodDogMTAwJTtcbiAgICBib3JkZXItcmFkaXVzOiAxcHg7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tdGVycmFjb3R0YSk7XG4gICAgYm94LXNoYWRvdzogMCAwIDhweCByZ2JhKDIwMCwgOTYsIDQyLCAwLjYpO1xuICB9XG5cbiAgJl9fcGVyY2VudCB7XG4gICAgbWluLXdpZHRoOiAyLjVyZW07XG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtbW9ubyk7XG4gICAgZm9udC1zaXplOiAwLjYycmVtO1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ },

/***/ 7559
/*!*********************************************************************!*\
  !*** ./src/app/layout/scroll-progress/scroll-progress.component.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ScrollProgressComponent: () => (/* binding */ ScrollProgressComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../core/gsap */ 653);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 6124);



const _c0 = ["fill"];
class ScrollProgressComponent {
  constructor(zone) {
    this.zone = zone;
    this.fill = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('fill', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "fill"
    }] : /* istanbul ignore next */[]));
  }
  ngAfterViewInit() {
    this.zone.runOutsideAngular(() => {
      this.ctx = _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.context(() => {
        const fill = this.fill().nativeElement;
        _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.set(fill, {
          scaleX: 0
        });
        const setProgress = _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.quickTo(fill, 'scaleX', {
          duration: 0.1,
          ease: 'none'
        });
        _core_gsap__WEBPACK_IMPORTED_MODULE_2__.ScrollTrigger.create({
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: self => setProgress(self.progress)
        });
      });
    });
  }
  ngOnDestroy() {
    this.ctx?.revert();
  }
  static {
    this.ɵfac = function ScrollProgressComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || ScrollProgressComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: ScrollProgressComponent,
      selectors: [["app-scroll-progress"]],
      viewQuery: function ScrollProgressComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuerySignal"](ctx.fill, _c0, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryAdvance"]();
        }
      },
      decls: 3,
      vars: 0,
      consts: [["fill", ""], ["aria-hidden", "true", 1, "progress"], [1, "progress__fill"]],
      template: function ScrollProgressComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdomElementStart"](0, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdomElement"](1, "div", 2, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdomElementEnd"]();
        }
      },
      styles: [".progress[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 60;\n  height: 3px;\n  pointer-events: none;\n  background: rgba(200, 96, 42, 0.12);\n}\n\n.progress__fill[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  transform-origin: left center;\n  transform: scaleX(0);\n  background: #c8602a;\n  box-shadow: 0 0 8px rgba(200, 96, 42, 0.6);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvbGF5b3V0L3Njcm9sbC1wcm9ncmVzcy9zY3JvbGwtcHJvZ3Jlc3MuY29tcG9uZW50LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUNNO0VBQ0UsZUFBQTtFQUNBLE1BQUE7RUFDQSxPQUFBO0VBQ0EsUUFBQTtFQUNBLFdBQUE7RUFDQSxXQUFBO0VBQ0Esb0JBQUE7RUFDQSxtQ0FBQTtBQUFSOztBQUVNO0VBQ0UsV0FBQTtFQUNBLFlBQUE7RUFDQSw2QkFBQTtFQUNBLG9CQUFBO0VBQ0EsbUJBQUE7RUFDQSwwQ0FBQTtBQUNSIiwic291cmNlc0NvbnRlbnQiOlsiXG4gICAgICAucHJvZ3Jlc3Mge1xuICAgICAgICBwb3NpdGlvbjogZml4ZWQ7XG4gICAgICAgIHRvcDogMDtcbiAgICAgICAgbGVmdDogMDtcbiAgICAgICAgcmlnaHQ6IDA7XG4gICAgICAgIHotaW5kZXg6IDYwO1xuICAgICAgICBoZWlnaHQ6IDNweDtcbiAgICAgICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG4gICAgICAgIGJhY2tncm91bmQ6IHJnYmEoMjAwLCA5NiwgNDIsIDAuMTIpO1xuICAgICAgfVxuICAgICAgLnByb2dyZXNzX19maWxsIHtcbiAgICAgICAgd2lkdGg6IDEwMCU7XG4gICAgICAgIGhlaWdodDogMTAwJTtcbiAgICAgICAgdHJhbnNmb3JtLW9yaWdpbjogbGVmdCBjZW50ZXI7XG4gICAgICAgIHRyYW5zZm9ybTogc2NhbGVYKDApO1xuICAgICAgICBiYWNrZ3JvdW5kOiAjYzg2MDJhO1xuICAgICAgICBib3gtc2hhZG93OiAwIDAgOHB4IHJnYmEoMjAwLCA5NiwgNDIsIDAuNik7XG4gICAgICB9XG4gICAgIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ },

/***/ 5873
/*!***************************************************************!*\
  !*** ./src/app/layout/section-rail/section-rail.component.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SectionRailComponent: () => (/* binding */ SectionRailComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _core_active_section_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../core/active-section.service */ 5303);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/gsap */ 653);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 6124);




const _c0 = ["fill"];
function SectionRailComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElement"](1, "span", 6)(2, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementStart"](3, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementEnd"]()();
  }
  if (rf & 2) {
    const label_r1 = ctx.$implicit;
    const ɵ$index_7_r2 = ctx.$index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵstyleProp"]("top", ctx_r2.positions[ɵ$index_7_r2], "%");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("is-active", ɵ$index_7_r2 === ctx_r2.active());
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("is-active", ɵ$index_7_r2 === ctx_r2.active());
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("is-active", ɵ$index_7_r2 === ctx_r2.active());
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](label_r1);
  }
}
/** Fixed left-hand progress thread with one orb per section (md and up). */
class SectionRailComponent {
  constructor(zone) {
    this.zone = zone;
    this.fill = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('fill', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "fill"
    }] : /* istanbul ignore next */[]));
    this.labels = _core_active_section_service__WEBPACK_IMPORTED_MODULE_2__.SECTION_IDS.map((_, i) => String(i + 1).padStart(2, '0'));
    /** Orb positions in % of the viewport height; evenly spread until measured. */
    this.positions = _core_active_section_service__WEBPACK_IMPORTED_MODULE_2__.SECTION_IDS.map((_, i) => 6 + i / (_core_active_section_service__WEBPACK_IMPORTED_MODULE_2__.SECTION_IDS.length - 1) * 88);
    /** Index of the currently active orb. */
    this.active = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(0, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "active"
    }] : /* istanbul ignore next */[]));
    this.thresholds = this.positions.map(p => p / 100);
  }
  ngAfterViewInit() {
    this.zone.runOutsideAngular(() => {
      this.ctx = _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.context(() => {
        const setFill = _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.quickTo(this.fill().nativeElement, 'scaleY', {
          duration: 0.1,
          ease: 'none'
        });
        _core_gsap__WEBPACK_IMPORTED_MODULE_3__.ScrollTrigger.create({
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: self => {
            setFill(self.progress);
            let index = 0;
            this.thresholds.forEach((t, i) => {
              if (t <= self.progress + 0.01) index = i;
            });
            if (index !== this.active()) this.zone.run(() => this.setActive(index));
          }
        });
      });
      // Like the reference, orb positions are measured shortly after start and on resize only.
      const timer = setTimeout(() => this.zone.run(() => this.measure()), 300);
      const onResize = () => this.zone.run(() => this.measure());
      window.addEventListener('resize', onResize);
      this.cleanup = () => {
        clearTimeout(timer);
        window.removeEventListener('resize', onResize);
      };
    });
  }
  setActive(index) {
    this.active.set(index);
  }
  measure() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const offset = window.innerHeight * 0.4;
    this.thresholds = _core_active_section_service__WEBPACK_IMPORTED_MODULE_2__.SECTION_IDS.map(id => {
      const section = document.getElementById(id);
      return section ? Math.max(0, section.offsetTop - offset) / scrollable : 0;
    });
    this.positions = this.thresholds.map(t => Math.min(98, Math.max(2, t * 100)));
  }
  ngOnDestroy() {
    this.ctx?.revert();
    this.cleanup?.();
  }
  static {
    this.ɵfac = function SectionRailComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || SectionRailComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
      type: SectionRailComponent,
      selectors: [["app-section-rail"]],
      viewQuery: function SectionRailComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuerySignal"](ctx.fill, _c0, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryAdvance"]();
        }
      },
      decls: 6,
      vars: 0,
      consts: [["fill", ""], ["aria-hidden", "true", 1, "rail"], [1, "rail__track"], [1, "rail__fill"], [1, "rail__orb", 3, "top"], [1, "rail__orb"], [1, "rail__pulse"], [1, "rail__dot"], [1, "rail__label"]],
      template: function SectionRailComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementStart"](0, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElement"](1, "div", 2)(2, "div", 3, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrepeaterCreate"](4, SectionRailComponent_For_5_Template, 5, 9, "div", 4, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrepeaterTrackByIndex"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrepeater"](ctx.labels);
        }
      },
      styles: [".rail[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 24px;\n  z-index: 30;\n  display: none;\n  width: 20px;\n  height: 100vh;\n  pointer-events: none;\n}\n@media (min-width: 48rem) {\n  .rail[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n.rail__track[_ngcontent-%COMP%], .rail__fill[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  width: 1px;\n  height: 100%;\n}\n.rail__track[_ngcontent-%COMP%] {\n  transform: translateX(-50%);\n  background: rgba(200, 96, 42, 0.15);\n}\n.rail__fill[_ngcontent-%COMP%] {\n  top: 0;\n  transform-origin: top center;\n  transform: translateX(-50%) scaleY(0);\n  background: #c8602a;\n  box-shadow: 0 0 6px rgba(200, 96, 42, 0.5);\n}\n.rail__orb[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transform: translate(-50%, -50%);\n}\n.rail__dot[_ngcontent-%COMP%] {\n  display: flex;\n  width: 10px;\n  height: 10px;\n  border-radius: 9999px;\n  border: 1px solid rgba(58, 69, 85, 0.8);\n  background: transparent;\n  transition: all 400ms cubic-bezier(0.4, 0, 0.2, 1);\n}\n.rail__dot.is-active[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  border: none;\n  background: #c8602a;\n  box-shadow: 0 0 10px rgba(200, 96, 42, 0.5);\n}\n.rail__pulse[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: -6px;\n  border-radius: 9999px;\n  border: 1px solid rgba(200, 96, 42, 0.4);\n  animation: orb-pulse 2.5s ease-in-out infinite;\n}\n.rail__label[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 20px;\n  white-space: nowrap;\n  font-family: var(--%NS%font-mono);\n  font-size: 9px;\n  color: var(--%NS%terracotta-text);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvbGF5b3V0L3NlY3Rpb24tcmFpbC9zZWN0aW9uLXJhaWwuY29tcG9uZW50LnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvc3R5bGVzL19taXhpbnMuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFFQTtFQUNFLGVBQUE7RUFDQSxNQUFBO0VBQ0EsVUFBQTtFQUNBLFdBQUE7RUFDQSxhQUFBO0VBQ0EsV0FBQTtFQUNBLGFBQUE7RUFDQSxvQkFBQTtBQURGO0FDRUU7RURURjtJQVdJLGNBQUE7RUFBRjtBQUNGO0FBRUU7RUFFRSxrQkFBQTtFQUNBLFNBQUE7RUFDQSxVQUFBO0VBQ0EsWUFBQTtBQURKO0FBSUU7RUFDRSwyQkFBQTtFQUNBLG1DQUFBO0FBRko7QUFLRTtFQUNFLE1BQUE7RUFDQSw0QkFBQTtFQUNBLHFDQUFBO0VBQ0EsbUJBQUE7RUFDQSwwQ0FBQTtBQUhKO0FBTUU7RUFDRSxrQkFBQTtFQUNBLFNBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtFQUNBLGdDQUFBO0FBSko7QUFPRTtFQUNFLGFBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLHFCQUFBO0VBQ0EsdUNBQUE7RUFDQSx1QkFBQTtFQUNBLGtEQUFBO0FBTEo7QUFPSTtFQUNFLFdBQUE7RUFDQSxZQUFBO0VBQ0EsWUFBQTtFQUNBLG1CQUFBO0VBQ0EsMkNBQUE7QUFMTjtBQVNFO0VBQ0Usa0JBQUE7RUFDQSxXQUFBO0VBQ0EscUJBQUE7RUFDQSx3Q0FBQTtFQUNBLDhDQUFBO0FBUEo7QUFVRTtFQUNFLGtCQUFBO0VBQ0EsVUFBQTtFQUNBLG1CQUFBO0VBQ0EsNkJBQUE7RUFDQSxjQUFBO0VBQ0EsNkJBQUE7QUFSSiIsInNvdXJjZXNDb250ZW50IjpbIkB1c2UgJ21peGlucycgYXMgKjtcblxuLnJhaWwge1xuICBwb3NpdGlvbjogZml4ZWQ7XG4gIHRvcDogMDtcbiAgbGVmdDogMjRweDtcbiAgei1pbmRleDogMzA7XG4gIGRpc3BsYXk6IG5vbmU7XG4gIHdpZHRoOiAyMHB4O1xuICBoZWlnaHQ6IDEwMHZoO1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcblxuICBAaW5jbHVkZSB1cChtZCkge1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuICB9XG5cbiAgJl9fdHJhY2ssXG4gICZfX2ZpbGwge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBsZWZ0OiA1MCU7XG4gICAgd2lkdGg6IDFweDtcbiAgICBoZWlnaHQ6IDEwMCU7XG4gIH1cblxuICAmX190cmFjayB7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKC01MCUpO1xuICAgIGJhY2tncm91bmQ6IHJnYmEoMjAwLCA5NiwgNDIsIDAuMTUpO1xuICB9XG5cbiAgJl9fZmlsbCB7XG4gICAgdG9wOiAwO1xuICAgIHRyYW5zZm9ybS1vcmlnaW46IHRvcCBjZW50ZXI7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKC01MCUpIHNjYWxlWSgwKTtcbiAgICBiYWNrZ3JvdW5kOiAjYzg2MDJhO1xuICAgIGJveC1zaGFkb3c6IDAgMCA2cHggcmdiYSgyMDAsIDk2LCA0MiwgMC41KTtcbiAgfVxuXG4gICZfX29yYiB7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIGxlZnQ6IDUwJTtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTUwJSk7XG4gIH1cblxuICAmX19kb3Qge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgd2lkdGg6IDEwcHg7XG4gICAgaGVpZ2h0OiAxMHB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDk5OTlweDtcbiAgICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDU4LCA2OSwgODUsIDAuOCk7XG4gICAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gICAgdHJhbnNpdGlvbjogYWxsIDQwMG1zIGN1YmljLWJlemllcigwLjQsIDAsIDAuMiwgMSk7XG5cbiAgICAmLmlzLWFjdGl2ZSB7XG4gICAgICB3aWR0aDogMTZweDtcbiAgICAgIGhlaWdodDogMTZweDtcbiAgICAgIGJvcmRlcjogbm9uZTtcbiAgICAgIGJhY2tncm91bmQ6ICNjODYwMmE7XG4gICAgICBib3gtc2hhZG93OiAwIDAgMTBweCByZ2JhKDIwMCwgOTYsIDQyLCAwLjUpO1xuICAgIH1cbiAgfVxuXG4gICZfX3B1bHNlIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgaW5zZXQ6IC02cHg7XG4gICAgYm9yZGVyLXJhZGl1czogOTk5OXB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjAwLCA5NiwgNDIsIDAuNCk7XG4gICAgYW5pbWF0aW9uOiBvcmItcHVsc2UgMi41cyBlYXNlLWluLW91dCBpbmZpbml0ZTtcbiAgfVxuXG4gICZfX2xhYmVsIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgbGVmdDogMjBweDtcbiAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgIGZvbnQtZmFtaWx5OiB2YXIoLS1mb250LW1vbm8pO1xuICAgIGZvbnQtc2l6ZTogOXB4O1xuICAgIGNvbG9yOiB2YXIoLS10ZXJyYWNvdHRhLXRleHQpO1xuICB9XG59XG4iLCJAdXNlICdzYXNzOm1hcCc7XG5cbi8vIFNhbWUgYnJlYWtwb2ludHMgYXMgdGhlIHJlZmVyZW5jZSAoVGFpbHdpbmQgdjQgZGVmYXVsdHMsIG1pbi13aWR0aCBvbmx5KS5cbiRicmVha3BvaW50czogKFxuICBzbTogNDByZW0sXG4gIG1kOiA0OHJlbSxcbiAgbGc6IDY0cmVtLFxuICB4bDogODByZW0sXG4pO1xuXG5AbWl4aW4gdXAoJGJwKSB7XG4gIEBtZWRpYSAobWluLXdpZHRoOiBtYXAuZ2V0KCRicmVha3BvaW50cywgJGJwKSkge1xuICAgIEBjb250ZW50O1xuICB9XG59XG5cbi8vIEV2ZXJ5IGhvdmVyIHN0eWxlIGxpdmVzIGJlaGluZCAoaG92ZXI6IGhvdmVyKSBzbyB0YXBzIG5ldmVyIGxlYXZlIHN0aWNreSBzdGF0ZXMuXG5AbWl4aW4gY2FuLWhvdmVyIHtcbiAgQG1lZGlhIChob3ZlcjogaG92ZXIpIHtcbiAgICBAY29udGVudDtcbiAgfVxufVxuXG5AbWl4aW4gaG92ZXIge1xuICBAaW5jbHVkZSBjYW4taG92ZXIge1xuICAgICY6aG92ZXIge1xuICAgICAgQGNvbnRlbnQ7XG4gICAgfVxuICB9XG59XG5cbkBtaXhpbiBsaW5lLWNsYW1wKCRsaW5lcykge1xuICBkaXNwbGF5OiAtd2Via2l0LWJveDtcbiAgLXdlYmtpdC1ib3gtb3JpZW50OiB2ZXJ0aWNhbDtcbiAgLXdlYmtpdC1saW5lLWNsYW1wOiAkbGluZXM7XG4gIG92ZXJmbG93OiBoaWRkZW47XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}

/***/ },

/***/ 7051
/*!*************************************************************!*\
  !*** ./src/app/layout/site-footer/site-footer.component.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SiteFooterComponent: () => (/* binding */ SiteFooterComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2260);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/gsap */ 653);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 6124);



const _c0 = ["icon"];
const _forTrack0 = ($index, $item) => $item.label;
function SiteFooterComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementStart"](0, "a", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomListener"]("mouseenter", function SiteFooterComponent_For_9_Template_a_mouseenter_0_listener() {
      const link_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.enter(link_r2.label));
    })("mouseleave", function SiteFooterComponent_For_9_Template_a_mouseleave_0_listener() {
      const link_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.leave(link_r2.label));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementStart"](1, "span", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementStart"](3, "div", 10, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementStart"](5, "svg", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElement"](6, "path");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementEnd"]()()();
  }
  if (rf & 2) {
    const link_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("is-dimmed", ctx_r2.hovered() !== null && ctx_r2.hovered() !== link_r2.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomProperty"]("href", link_r2.href, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵattribute"]("target", link_r2.brand === "gmail" ? null : "_blank");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](link_r2.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵattribute"]("fill", ctx_r2.colors[link_r2.brand]);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵattribute"]("d", ctx_r2.paths[link_r2.brand]);
  }
}
// Brand marks (Simple Icons, CC0), drawn on a 24x24 grid.
const BRAND_PATHS = {
  github: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  behance: 'M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.586.357 1.217.341 1.851a3.564 3.564 0 0 1-.506 1.958 3.75 3.75 0 0 1-1.503 1.287 3.649 3.649 0 0 1 2.044 1.462c.513.817.774 1.768.75 2.732a4.457 4.457 0 0 1-.461 2.087 4.38 4.38 0 0 1-1.278 1.473 5.647 5.647 0 0 1-1.858.84 8.3 8.3 0 0 1-2.13.276H0V4.084h6.947Zm-.443 15.08a4.024 4.024 0 0 0 .866-.091c.267-.054.52-.159.746-.31.214-.144.389-.338.508-.567a1.987 1.987 0 0 0 .19-.912 1.853 1.853 0 0 0-.618-1.556 2.497 2.497 0 0 0-1.637-.47H3.052v3.906h3.452Zm-.218-6.539a2.02 2.02 0 0 0 1.236-.364c.336-.276.513-.701.475-1.135a1.427 1.427 0 0 0-.168-.719 1.112 1.112 0 0 0-.453-.428 1.926 1.926 0 0 0-.641-.215 3.954 3.954 0 0 0-.75-.063H3.052v2.924h3.234Zm13.256 1.271a2.155 2.155 0 0 0-1.663-.596 2.539 2.539 0 0 0-1.207.247 2.272 2.272 0 0 0-.766.616 2.282 2.282 0 0 0-.411.783c-.075.25-.12.508-.137.766h4.746a3.382 3.382 0 0 0-.562-1.816ZM15.497 5.502h5.946v1.442h-5.946V5.502Z',
  gmail: 'M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z'
};
const BRAND_COLORS = {
  github: '#f5f0e8',
  linkedin: '#0a66c2',
  behance: '#1769ff',
  gmail: '#ea4335'
};
class SiteFooterComponent {
  constructor(zone) {
    this.zone = zone;
    this.socials = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(/* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "socials"
    }] : /* istanbul ignore next */[]));
    this.email = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(/* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "email"
    }] : /* istanbul ignore next */[]));
    this.year = new Date().getFullYear();
    this.paths = BRAND_PATHS;
    this.colors = BRAND_COLORS;
    this.hovered = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(null, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "hovered"
    }] : /* istanbul ignore next */[]));
    /** Social links plus Gmail, derived from the current inputs. */
    this.links = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => {
      const brand = label => label.toLowerCase();
      return [...this.socials().map(link => ({
        ...link,
        brand: brand(link.label)
      })), {
        label: 'Gmail',
        href: `mailto:${this.email()}`,
        brand: 'gmail'
      }];
    }, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "links"
    }] : /* istanbul ignore next */[]));
    this.iconEls = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChildren)('icon', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "iconEls"
    }] : /* istanbul ignore next */[]));
  }
  ngAfterViewInit() {
    this.iconEls().forEach(({
      nativeElement
    }) => _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.set(nativeElement, {
      y: -40,
      opacity: 0,
      filter: 'blur(2px)'
    }));
    // Any click anywhere gives the floating icon a little pulse.
    this.zone.runOutsideAngular(() => {
      const pulse = () => {
        const icon = this.iconFor(this.hovered());
        if (icon) _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.fromTo(icon, {
          scale: 1
        }, {
          keyframes: {
            scale: [1, 1.3, 1]
          },
          duration: 0.3,
          ease: 'none'
        });
      };
      window.addEventListener('click', pulse);
      this.cleanup = () => window.removeEventListener('click', pulse);
    });
  }
  enter(label) {
    const previous = this.hovered();
    this.hovered.set(label);
    if (previous && previous !== label) this.hideIcon(previous);
    const icon = this.iconFor(label);
    if (!icon) return;
    this.zone.runOutsideAngular(() => _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.fromTo(icon, {
      y: -40,
      opacity: 0,
      filter: 'blur(2px)',
      rotation: Math.random() * 20 - 10
    }, {
      y: -50,
      opacity: 1,
      filter: 'blur(0px)',
      duration: 0.2,
      ease: 'power1.inOut',
      overwrite: true
    }));
  }
  leave(label) {
    if (this.hovered() === label) {
      this.hovered.set(null);
    }
    this.hideIcon(label);
  }
  hideIcon(label) {
    const icon = this.iconFor(label);
    if (icon) {
      this.zone.runOutsideAngular(() => _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.to(icon, {
        y: -40,
        opacity: 0,
        filter: 'blur(2px)',
        duration: 0.2,
        ease: 'power1.inOut',
        overwrite: true
      }));
    }
  }
  iconFor(label) {
    const index = this.links().findIndex(link => link.label === label);
    return index < 0 ? undefined : this.iconEls()[index]?.nativeElement;
  }
  ngOnDestroy() {
    this.cleanup?.();
  }
  static {
    this.ɵfac = function SiteFooterComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || SiteFooterComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
      type: SiteFooterComponent,
      selectors: [["app-site-footer"]],
      viewQuery: function SiteFooterComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuerySignal"](ctx.iconEls, _c0, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryAdvance"]();
        }
      },
      inputs: {
        socials: [1, "socials"],
        email: [1, "email"]
      },
      decls: 12,
      vars: 1,
      consts: [["icon", ""], [1, "footer"], [1, "container-site", "footer__inner"], [1, "footer__brand"], [1, "footer__tagline"], [1, "footer__links"], ["rel", "noreferrer", 1, "footer__link", 3, "is-dimmed", "href"], [1, "footer__copy"], ["rel", "noreferrer", 1, "footer__link", 3, "mouseenter", "mouseleave", "href"], [1, "footer__label"], ["aria-hidden", "true", 1, "footer__icon"], ["viewBox", "0 0 24 24", "width", "48", "height", "48"]],
      template: function SiteFooterComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementStart"](0, "footer", 1)(1, "div", 2)(2, "div")(3, "p", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4, "Portfolio");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementStart"](5, "p", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](6, "Built with craft and care.");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementStart"](7, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrepeaterCreate"](8, SiteFooterComponent_For_9_Template, 7, 7, "a", 6, _forTrack0);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementStart"](10, "p", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrepeater"](ctx.links());
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"]("\u00A9 ", ctx.year);
        }
      },
      styles: [".footer[_ngcontent-%COMP%] {\n  margin-top: 0;\n  padding: 24px 0;\n  border-top: 1px solid var(--%NS%border);\n}\n.footer__inner[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: space-between;\n  gap: 24px;\n}\n@media (min-width: 48rem) {\n  .footer__inner[_ngcontent-%COMP%] {\n    flex-direction: row;\n  }\n}\n.footer__brand[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 600;\n  color: var(--%NS%foreground);\n}\n.footer__tagline[_ngcontent-%COMP%] {\n  margin-top: 4px;\n  font-size: 14px;\n  line-height: 20px;\n  color: var(--%NS%muted-foreground);\n}\n.footer__links[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 16px;\n}\n.footer__link[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 8px 12px;\n  cursor: pointer;\n  transition: opacity 0.2s var(--%NS%ease-default);\n}\n@media (min-width: 40rem) {\n  .footer__link[_ngcontent-%COMP%] {\n    padding: 8px 20px;\n  }\n}\n.footer__link.is-dimmed[_ngcontent-%COMP%] {\n  opacity: 0.5;\n}\n.footer__label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  line-height: 20px;\n  font-weight: 500;\n}\n.footer__icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n  opacity: 0;\n}\n.footer__icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  flex: none;\n}\n.footer__copy[_ngcontent-%COMP%] {\n  font-size: 14px;\n  line-height: 20px;\n  color: var(--%NS%muted-foreground);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvbGF5b3V0L3NpdGUtZm9vdGVyL3NpdGUtZm9vdGVyLmNvbXBvbmVudC5zY3NzIiwid2VicGFjazovLy4vc3JjL3N0eWxlcy9fbWl4aW5zLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBRUE7RUFDRSxhQUFBO0VBQ0EsZUFBQTtFQUNBLG1DQUFBO0FBREY7QUFHRTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0VBQ0EsOEJBQUE7RUFDQSxTQUFBO0FBREo7QUNBRTtFREpBO0lBUUksbUJBQUE7RUFBSjtBQUNGO0FBR0U7RUFDRSxnQ0FBQTtFQUNBLGdCQUFBO0VBQ0Esd0JBQUE7QUFESjtBQUlFO0VBQ0UsZUFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLDhCQUFBO0FBRko7QUFLRTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsU0FBQTtBQUhKO0FBTUU7RUFDRSxrQkFBQTtFQUVBLGlCQUFBO0VBQ0EsZUFBQTtFQUVBLDRDQUFBO0FBTko7QUM1QkU7RUQ0QkE7SUFTSSxpQkFBQTtFQUxKO0FBQ0Y7QUFPSTtFQUNFLFlBQUE7QUFMTjtBQVNFO0VBQ0UsY0FBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLGdCQUFBO0FBUEo7QUFVRTtFQUNFLGtCQUFBO0VBQ0EsT0FBQTtFQUNBLFFBQUE7RUFDQSxTQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLG9CQUFBO0VBQ0EsVUFBQTtBQVJKO0FBVUk7RUFDRSxXQUFBO0VBQ0EsWUFBQTtFQUNBLFVBQUE7QUFSTjtBQVlFO0VBQ0UsZUFBQTtFQUNBLGlCQUFBO0VBQ0EsOEJBQUE7QUFWSiIsInNvdXJjZXNDb250ZW50IjpbIkB1c2UgJ21peGlucycgYXMgKjtcblxuLmZvb3RlciB7XG4gIG1hcmdpbi10b3A6IDA7XG4gIHBhZGRpbmc6IDI0cHggMDtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XG5cbiAgJl9faW5uZXIge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICBnYXA6IDI0cHg7XG5cbiAgICBAaW5jbHVkZSB1cChtZCkge1xuICAgICAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgICB9XG4gIH1cblxuICAmX19icmFuZCB7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtZGlzcGxheSk7XG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICBjb2xvcjogdmFyKC0tZm9yZWdyb3VuZCk7XG4gIH1cblxuICAmX190YWdsaW5lIHtcbiAgICBtYXJnaW4tdG9wOiA0cHg7XG4gICAgZm9udC1zaXplOiAxNHB4O1xuICAgIGxpbmUtaGVpZ2h0OiAyMHB4O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgfVxuXG4gICZfX2xpbmtzIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgZ2FwOiAxNnB4O1xuICB9XG5cbiAgJl9fbGluayB7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIC8vIEZvdXIgbGlua3MgKHRoZSByZWZlcmVuY2UgaGFzIHRocmVlKSBuZWVkIHNsaW1tZXIgcGFkZGluZyBvbiBwaG9uZXMuXG4gICAgcGFkZGluZzogOHB4IDEycHg7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuXG4gICAgdHJhbnNpdGlvbjogb3BhY2l0eSAwLjJzIHZhcigtLWVhc2UtZGVmYXVsdCk7XG5cbiAgICBAaW5jbHVkZSB1cChzbSkge1xuICAgICAgcGFkZGluZzogOHB4IDIwcHg7XG4gICAgfVxuXG4gICAgJi5pcy1kaW1tZWQge1xuICAgICAgb3BhY2l0eTogMC41O1xuICAgIH1cbiAgfVxuXG4gICZfX2xhYmVsIHtcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgICBmb250LXNpemU6IDE0cHg7XG4gICAgbGluZS1oZWlnaHQ6IDIwcHg7XG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgfVxuXG4gICZfX2ljb24ge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBsZWZ0OiAwO1xuICAgIHJpZ2h0OiAwO1xuICAgIGJvdHRvbTogMDtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgaGVpZ2h0OiAxMDAlO1xuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICAgIG9wYWNpdHk6IDA7XG5cbiAgICBzdmcge1xuICAgICAgd2lkdGg6IDQ4cHg7XG4gICAgICBoZWlnaHQ6IDQ4cHg7XG4gICAgICBmbGV4OiBub25lO1xuICAgIH1cbiAgfVxuXG4gICZfX2NvcHkge1xuICAgIGZvbnQtc2l6ZTogMTRweDtcbiAgICBsaW5lLWhlaWdodDogMjBweDtcbiAgICBjb2xvcjogdmFyKC0tbXV0ZWQtZm9yZWdyb3VuZCk7XG4gIH1cbn1cbiIsIkB1c2UgJ3Nhc3M6bWFwJztcblxuLy8gU2FtZSBicmVha3BvaW50cyBhcyB0aGUgcmVmZXJlbmNlIChUYWlsd2luZCB2NCBkZWZhdWx0cywgbWluLXdpZHRoIG9ubHkpLlxuJGJyZWFrcG9pbnRzOiAoXG4gIHNtOiA0MHJlbSxcbiAgbWQ6IDQ4cmVtLFxuICBsZzogNjRyZW0sXG4gIHhsOiA4MHJlbSxcbik7XG5cbkBtaXhpbiB1cCgkYnApIHtcbiAgQG1lZGlhIChtaW4td2lkdGg6IG1hcC5nZXQoJGJyZWFrcG9pbnRzLCAkYnApKSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuLy8gRXZlcnkgaG92ZXIgc3R5bGUgbGl2ZXMgYmVoaW5kIChob3ZlcjogaG92ZXIpIHNvIHRhcHMgbmV2ZXIgbGVhdmUgc3RpY2t5IHN0YXRlcy5cbkBtaXhpbiBjYW4taG92ZXIge1xuICBAbWVkaWEgKGhvdmVyOiBob3Zlcikge1xuICAgIEBjb250ZW50O1xuICB9XG59XG5cbkBtaXhpbiBob3ZlciB7XG4gIEBpbmNsdWRlIGNhbi1ob3ZlciB7XG4gICAgJjpob3ZlciB7XG4gICAgICBAY29udGVudDtcbiAgICB9XG4gIH1cbn1cblxuQG1peGluIGxpbmUtY2xhbXAoJGxpbmVzKSB7XG4gIGRpc3BsYXk6IC13ZWJraXQtYm94O1xuICAtd2Via2l0LWJveC1vcmllbnQ6IHZlcnRpY2FsO1xuICAtd2Via2l0LWxpbmUtY2xhbXA6ICRsaW5lcztcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ },

/***/ 9287
/*!*******************************************************!*\
  !*** ./src/app/layout/site-nav/site-nav.component.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SiteNavComponent: () => (/* binding */ SiteNavComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _core_active_section_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../core/active-section.service */ 5303);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/gsap */ 653);
/* harmony import */ var _core_springs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../core/springs */ 6306);
/* harmony import */ var _shared_icon_icon_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../shared/icon/icon.component */ 1828);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 6124);






const _c0 = ["nav"];
const _c1 = ["item"];
const _c2 = ["indicator"];
const _forTrack0 = ($index, $item) => $item.id;
function SiteNavComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "li", 10)(1, "div", 11, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](3, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "a", 13)(5, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](6, "app-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](7, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](9, "a", 17)(10, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](11, "app-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](12, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](14, "span", 18, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵclassProp"]("is-active", ctx_r1.active() === item_r1.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("href", "#" + item_r1.id, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("aria-current", ctx_r1.active() === item_r1.id ? "true" : null)("aria-label", item_r1.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("name", item_r1.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](item_r1.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("href", "#" + item_r1.id, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("name", item_r1.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](item_r1.label);
  }
}
const GLOW_OUT_OPACITY_EASE = (0,_core_springs__WEBPACK_IMPORTED_MODULE_4__.cubicBezier)(0.25, 0.1, 0.35, 1);
class SiteNavComponent {
  constructor(zone, cdr, activeSection) {
    this.zone = zone;
    this.cdr = cdr;
    this.activeSection = activeSection;
    this.initials = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(/* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "initials"
    }] : /* istanbul ignore next */[]));
    this.items = [{
      id: 'about',
      label: 'About',
      icon: 'user'
    }, {
      id: 'experience',
      label: 'Experience',
      icon: 'briefcase'
    }, {
      id: 'projects',
      label: 'Projects',
      icon: 'folder-kanban'
    }, {
      id: 'skills',
      label: 'Skills',
      icon: 'code-xml'
    }, {
      id: 'contact',
      label: 'Contact',
      icon: 'mail'
    }];
    this.active = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)('hero', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "active"
    }] : /* istanbul ignore next */[]));
    this.nav = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('nav', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "nav"
    }] : /* istanbul ignore next */[]));
    this.itemEls = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChildren)('item', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "itemEls"
    }] : /* istanbul ignore next */[]));
    this.indicatorEls = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChildren)('indicator', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "indicatorEls"
    }] : /* istanbul ignore next */[]));
    this.cleanups = [];
  }
  ngAfterViewInit() {
    this.zone.runOutsideAngular(() => {
      this.itemEls().forEach(({
        nativeElement
      }) => this.bindFlip(nativeElement));
      const nav = this.nav().nativeElement;
      const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 48);
      window.addEventListener('scroll', onScroll, {
        passive: true
      });
      this.cleanups.push(() => window.removeEventListener('scroll', onScroll));
    });
    this.subscription = this.activeSection.active$.subscribe(id => {
      const previous = this.active();
      this.active.set(id);
      this.cdr.markForCheck();
      this.zone.runOutsideAngular(() => this.moveIndicator(previous, id));
    });
  }
  /** Hovering flips the label up like a rolling sign while a glow blooms behind it. */
  bindFlip(item) {
    const front = item.querySelector('.nav__link--front');
    const back = item.querySelector('.nav__link--back');
    const glow = item.querySelector('.nav__glow');
    _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.set(front, {
      rotateX: 0,
      opacity: 1
    });
    _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.set(back, {
      rotateX: 90,
      opacity: 0
    });
    _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.set(glow, {
      opacity: 0,
      scale: 0.8
    });
    const enter = event => {
      if (event.pointerType === 'touch') return;
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.to(front, {
        rotateX: -90,
        opacity: 0,
        ..._core_springs__WEBPACK_IMPORTED_MODULE_4__.FLIP_SPRING,
        overwrite: true
      });
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.to(back, {
        rotateX: 0,
        opacity: 1,
        ..._core_springs__WEBPACK_IMPORTED_MODULE_4__.FLIP_SPRING,
        overwrite: true
      });
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.to(glow, {
        opacity: 1,
        duration: 0.5,
        ease: _core_springs__WEBPACK_IMPORTED_MODULE_4__.EASE_DEFAULT,
        overwrite: 'auto'
      });
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.to(glow, {
        scale: 2,
        ..._core_springs__WEBPACK_IMPORTED_MODULE_4__.GLOW_IN_SPRING,
        overwrite: 'auto'
      });
    };
    const leave = event => {
      if (event.pointerType === 'touch') return;
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.to(front, {
        rotateX: 0,
        opacity: 1,
        ..._core_springs__WEBPACK_IMPORTED_MODULE_4__.FLIP_SPRING,
        overwrite: true
      });
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.to(back, {
        rotateX: 90,
        opacity: 0,
        ..._core_springs__WEBPACK_IMPORTED_MODULE_4__.FLIP_SPRING,
        overwrite: true
      });
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.to(glow, {
        opacity: 0,
        duration: 0.3,
        ease: GLOW_OUT_OPACITY_EASE,
        overwrite: 'auto'
      });
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.to(glow, {
        scale: 0.8,
        ..._core_springs__WEBPACK_IMPORTED_MODULE_4__.GLOW_OUT_SPRING,
        overwrite: 'auto'
      });
    };
    item.addEventListener('pointerenter', enter);
    item.addEventListener('pointerleave', leave);
    this.cleanups.push(() => {
      item.removeEventListener('pointerenter', enter);
      item.removeEventListener('pointerleave', leave);
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.killTweensOf([front, back, glow]);
    });
  }
  /** The indicator pops in under the first active item, then crossfades in place between items. */
  moveIndicator(from, to) {
    const indicator = id => {
      const index = this.items.findIndex(item => item.id === id);
      return index < 0 ? undefined : this.indicatorEls()[index]?.nativeElement;
    };
    const previous = indicator(from);
    const next = indicator(to);
    if (previous && next) {
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.to(previous, {
        opacity: 0,
        ..._core_springs__WEBPACK_IMPORTED_MODULE_4__.INDICATOR_SPRING,
        overwrite: true
      });
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.set(next, {
        scaleX: 1
      });
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.to(next, {
        opacity: 1,
        ..._core_springs__WEBPACK_IMPORTED_MODULE_4__.INDICATOR_SPRING,
        overwrite: true
      });
    } else if (next) {
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.fromTo(next, {
        opacity: 0,
        scaleX: 0
      }, {
        opacity: 1,
        scaleX: 1,
        ..._core_springs__WEBPACK_IMPORTED_MODULE_4__.INDICATOR_SPRING,
        overwrite: true
      });
    } else if (previous) {
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.to(previous, {
        opacity: 0,
        scaleX: 0,
        ..._core_springs__WEBPACK_IMPORTED_MODULE_4__.INDICATOR_SPRING,
        overwrite: true
      });
    }
  }
  ngOnDestroy() {
    this.subscription?.unsubscribe();
    this.cleanups.forEach(cleanup => cleanup());
  }
  static {
    this.ɵfac = function SiteNavComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || SiteNavComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_core_active_section_service__WEBPACK_IMPORTED_MODULE_2__.ActiveSectionService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
      type: SiteNavComponent,
      selectors: [["app-site-nav"]],
      viewQuery: function SiteNavComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵviewQuerySignal"](ctx.nav, _c0, 5)(ctx.itemEls, _c1, 5)(ctx.indicatorEls, _c2, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵqueryAdvance"](3);
        }
      },
      inputs: {
        initials: [1, "initials"]
      },
      decls: 12,
      vars: 1,
      consts: [["nav", ""], ["item", ""], ["indicator", ""], [1, "nav-wrap"], ["aria-label", "Main navigation", 1, "nav"], ["href", "#hero", 1, "nav__logo"], [1, "nav__initials"], [1, "nav__divider"], [1, "nav__brand"], ["role", "list", 1, "nav__list"], [1, "nav__li"], [1, "nav__item"], [1, "nav__glow"], [1, "nav__link", "nav__link--front", 3, "href"], [1, "nav__icon"], [3, "name"], [1, "nav__label"], ["tabindex", "-1", "aria-hidden", "true", 1, "nav__link", "nav__link--back", 3, "href"], [1, "nav__indicator"]],
      template: function SiteNavComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 3)(1, "nav", 4, 0)(3, "a", 5)(4, "span", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](6, "span", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](7, "span", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](8, "Portfolio");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](9, "ul", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrepeaterCreate"](10, SiteNavComponent_For_11_Template, 16, 10, "li", 10, _forTrack0);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](ctx.initials);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrepeater"](ctx.items);
        }
      },
      dependencies: [_shared_icon_icon_component__WEBPACK_IMPORTED_MODULE_5__.IconComponent],
      styles: [".nav-wrap[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 50;\n  display: flex;\n  justify-content: center;\n  padding-top: 16px;\n  pointer-events: none;\n}\n\n.nav[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 6px 8px;\n  border-radius: var(--%NS%radius-2xl);\n  border: 1px solid rgba(58, 69, 85, 0.7);\n  background: rgba(26, 30, 36, 0.96);\n  -webkit-backdrop-filter: blur(24px);\n  backdrop-filter: blur(24px);\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);\n  pointer-events: auto;\n  transition: box-shadow 0.5s var(--%NS%ease-default);\n}\n.nav.is-scrolled[_ngcontent-%COMP%] {\n  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(58, 69, 85, 0.4);\n}\n.nav__logo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-right: 4px;\n  padding: 6px 12px;\n  border-radius: var(--%NS%radius-xl);\n}\n@media (hover: hover) {\n  .nav__logo[_ngcontent-%COMP%]:hover   .nav__initials[_ngcontent-%COMP%] {\n    color: var(--%NS%terracotta-text);\n  }\n}\n.nav__initials[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  line-height: 20px;\n  font-weight: 600;\n  letter-spacing: -0.025em;\n  color: var(--%NS%foreground);\n  transition: color 0.2s var(--%NS%ease-default);\n}\n.nav__divider[_ngcontent-%COMP%] {\n  width: 1px;\n  height: 12px;\n  background: var(--%NS%border);\n}\n.nav__brand[_ngcontent-%COMP%] {\n  display: none;\n  font-family: var(--%NS%font-mono);\n  font-size: 11px;\n  line-height: 1.6;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: var(--%NS%muted-foreground);\n}\n@media (min-width: 40rem) {\n  .nav__brand[_ngcontent-%COMP%] {\n    display: inline;\n  }\n}\n.nav__list[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n.nav__li[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.nav__item[_ngcontent-%COMP%] {\n  position: relative;\n  display: block;\n  border-radius: var(--%NS%radius-xl);\n  overflow: visible;\n  perspective: 600px;\n}\n@media (hover: hover) {\n  .nav__item[_ngcontent-%COMP%]:hover   .nav__icon[_ngcontent-%COMP%] {\n    color: var(--%NS%terracotta);\n  }\n}\n.nav__glow[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  z-index: 0;\n  border-radius: var(--%NS%radius-xl);\n  pointer-events: none;\n  opacity: 0;\n  transform: scale(0.8);\n  background: radial-gradient(circle, rgba(200, 96, 42, 0.22) 0%, rgba(200, 96, 42, 0.06) 50%, rgba(200, 96, 42, 0) 100%);\n}\n.nav__link[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 10px;\n  border-radius: var(--%NS%radius-xl);\n  font-size: 14px;\n  line-height: 20px;\n  color: var(--%NS%muted-foreground);\n  transform-style: preserve-3d;\n  transition: color 0.15s var(--%NS%ease-default);\n}\n@media (min-width: 40rem) {\n  .nav__link[_ngcontent-%COMP%] {\n    padding: 6px 12px;\n  }\n}\n.nav__link--front[_ngcontent-%COMP%] {\n  transform-origin: center bottom;\n}\n.nav__link--front.is-active[_ngcontent-%COMP%] {\n  color: var(--%NS%terracotta-text);\n}\n.nav__link--back[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  transform-origin: center top;\n  transform: rotateX(90deg);\n  opacity: 0;\n}\n.nav__icon[_ngcontent-%COMP%] {\n  display: flex;\n  transition: color 0.3s var(--%NS%ease-default);\n}\n.nav__label[_ngcontent-%COMP%] {\n  display: none;\n  font-family: var(--%NS%font-body);\n  font-weight: 500;\n}\n@media (min-width: 40rem) {\n  .nav__label[_ngcontent-%COMP%] {\n    display: inline;\n  }\n}\n.nav__indicator[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: -4px;\n  width: 16px;\n  height: 2px;\n  border-radius: 9999px;\n  background: var(--%NS%terracotta);\n  opacity: 0;\n  transform: scaleX(0);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvbGF5b3V0L3NpdGUtbmF2L3NpdGUtbmF2LmNvbXBvbmVudC5zY3NzIiwid2VicGFjazovLy4vc3JjL3N0eWxlcy9fbWl4aW5zLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBRUE7RUFDRSxlQUFBO0VBQ0EsTUFBQTtFQUNBLE9BQUE7RUFDQSxRQUFBO0VBQ0EsV0FBQTtFQUNBLGFBQUE7RUFDQSx1QkFBQTtFQUNBLGlCQUFBO0VBQ0Esb0JBQUE7QUFERjs7QUFJQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7RUFDQSxnQkFBQTtFQUNBLGdDQUFBO0VBQ0EsdUNBQUE7RUFFQSxrQ0FBQTtFQUNBLG1DQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQ0FBQTtFQUNBLG9CQUFBO0VBQ0EsK0NBQUE7QUFGRjtBQUlFO0VBQ0UsMEVBQUE7QUFGSjtBQUtFO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtFQUNBLGlCQUFBO0VBQ0EsaUJBQUE7RUFDQSwrQkFBQTtBQUhKO0FDbEJFO0VEd0JJO0lBQ0UsNkJBQUE7RUFITjtBQUNGO0FBT0U7RUFDRSxnQ0FBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLGdCQUFBO0VBQ0Esd0JBQUE7RUFDQSx3QkFBQTtFQUNBLDBDQUFBO0FBTEo7QUFRRTtFQUNFLFVBQUE7RUFDQSxZQUFBO0VBQ0EseUJBQUE7QUFOSjtBQVNFO0VBQ0UsYUFBQTtFQUNBLDZCQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0Esc0JBQUE7RUFDQSx5QkFBQTtFQUNBLDhCQUFBO0FBUEo7QUNyREU7RURxREE7SUFVSSxlQUFBO0VBTko7QUFDRjtBQVNFO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtBQVBKO0FBVUU7RUFDRSxrQkFBQTtFQUNBLGFBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0FBUko7QUFXRTtFQUNFLGtCQUFBO0VBQ0EsY0FBQTtFQUNBLCtCQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtBQVRKO0FDckVFO0VEaUZJO0lBQ0Usd0JBQUE7RUFUTjtBQUNGO0FBYUU7RUFDRSxrQkFBQTtFQUNBLFFBQUE7RUFDQSxVQUFBO0VBQ0EsK0JBQUE7RUFDQSxvQkFBQTtFQUNBLFVBQUE7RUFDQSxxQkFBQTtFQUNBLHVIQUFBO0FBWEo7QUFjRTtFQUNFLGtCQUFBO0VBQ0EsV0FBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7RUFDQSxpQkFBQTtFQUNBLCtCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0EsOEJBQUE7RUFDQSw0QkFBQTtFQUNBLDJDQUFBO0FBWko7QUN6R0U7RUR5R0E7SUFlSSxpQkFBQTtFQVhKO0FBQ0Y7QUFhSTtFQUNFLCtCQUFBO0FBWE47QUFhTTtFQUNFLDZCQUFBO0FBWFI7QUFlSTtFQUNFLGtCQUFBO0VBQ0EsUUFBQTtFQUNBLDRCQUFBO0VBQ0EseUJBQUE7RUFDQSxVQUFBO0FBYk47QUFpQkU7RUFDRSxhQUFBO0VBQ0EsMENBQUE7QUFmSjtBQWtCRTtFQUNFLGFBQUE7RUFDQSw2QkFBQTtFQUNBLGdCQUFBO0FBaEJKO0FDcElFO0VEaUpBO0lBTUksZUFBQTtFQWZKO0FBQ0Y7QUFrQkU7RUFDRSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxXQUFBO0VBQ0EsV0FBQTtFQUNBLHFCQUFBO0VBQ0EsNkJBQUE7RUFDQSxVQUFBO0VBQ0Esb0JBQUE7QUFoQkoiLCJzb3VyY2VzQ29udGVudCI6WyJAdXNlICdtaXhpbnMnIGFzICo7XG5cbi5uYXYtd3JhcCB7XG4gIHBvc2l0aW9uOiBmaXhlZDtcbiAgdG9wOiAwO1xuICBsZWZ0OiAwO1xuICByaWdodDogMDtcbiAgei1pbmRleDogNTA7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBwYWRkaW5nLXRvcDogMTZweDtcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG59XG5cbi5uYXYge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDRweDtcbiAgcGFkZGluZzogNnB4IDhweDtcbiAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzLTJ4bCk7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoNTgsIDY5LCA4NSwgMC43KTtcbiAgLy8gMC45NiBrZWVwcyBuYXYgdGV4dCBhdCA0LjU6MSBvciBtb3JlIGV2ZW4gd2hlbiBhIGJyaWdodCBzY3JlZW5zaG90IHNjcm9sbHMgYmVuZWF0aC5cbiAgYmFja2dyb3VuZDogcmdiYSgyNiwgMzAsIDM2LCAwLjk2KTtcbiAgLXdlYmtpdC1iYWNrZHJvcC1maWx0ZXI6IGJsdXIoMjRweCk7XG4gIGJhY2tkcm9wLWZpbHRlcjogYmx1cigyNHB4KTtcbiAgYm94LXNoYWRvdzogMCA0cHggMjBweCByZ2JhKDAsIDAsIDAsIDAuMjUpO1xuICBwb2ludGVyLWV2ZW50czogYXV0bztcbiAgdHJhbnNpdGlvbjogYm94LXNoYWRvdyAwLjVzIHZhcigtLWVhc2UtZGVmYXVsdCk7XG5cbiAgJi5pcy1zY3JvbGxlZCB7XG4gICAgYm94LXNoYWRvdzogMCA4cHggNDBweCByZ2JhKDAsIDAsIDAsIDAuNSksIDAgMCAwIDFweCByZ2JhKDU4LCA2OSwgODUsIDAuNCk7XG4gIH1cblxuICAmX19sb2dvIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgZ2FwOiA4cHg7XG4gICAgbWFyZ2luLXJpZ2h0OiA0cHg7XG4gICAgcGFkZGluZzogNnB4IDEycHg7XG4gICAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzLXhsKTtcblxuICAgIEBpbmNsdWRlIGNhbi1ob3ZlciB7XG4gICAgICAmOmhvdmVyIC5uYXZfX2luaXRpYWxzIHtcbiAgICAgICAgY29sb3I6IHZhcigtLXRlcnJhY290dGEtdGV4dCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgJl9faW5pdGlhbHMge1xuICAgIGZvbnQtZmFtaWx5OiB2YXIoLS1mb250LWRpc3BsYXkpO1xuICAgIGZvbnQtc2l6ZTogMTRweDtcbiAgICBsaW5lLWhlaWdodDogMjBweDtcbiAgICBmb250LXdlaWdodDogNjAwO1xuICAgIGxldHRlci1zcGFjaW5nOiAtMC4wMjVlbTtcbiAgICBjb2xvcjogdmFyKC0tZm9yZWdyb3VuZCk7XG4gICAgdHJhbnNpdGlvbjogY29sb3IgMC4ycyB2YXIoLS1lYXNlLWRlZmF1bHQpO1xuICB9XG5cbiAgJl9fZGl2aWRlciB7XG4gICAgd2lkdGg6IDFweDtcbiAgICBoZWlnaHQ6IDEycHg7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tYm9yZGVyKTtcbiAgfVxuXG4gICZfX2JyYW5kIHtcbiAgICBkaXNwbGF5OiBub25lO1xuICAgIGZvbnQtZmFtaWx5OiB2YXIoLS1mb250LW1vbm8pO1xuICAgIGZvbnQtc2l6ZTogMTFweDtcbiAgICBsaW5lLWhlaWdodDogMS42O1xuICAgIGxldHRlci1zcGFjaW5nOiAwLjEyZW07XG4gICAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgICBjb2xvcjogdmFyKC0tbXV0ZWQtZm9yZWdyb3VuZCk7XG5cbiAgICBAaW5jbHVkZSB1cChzbSkge1xuICAgICAgZGlzcGxheTogaW5saW5lO1xuICAgIH1cbiAgfVxuXG4gICZfX2xpc3Qge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBnYXA6IDJweDtcbiAgfVxuXG4gICZfX2xpIHtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIH1cblxuICAmX19pdGVtIHtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgZGlzcGxheTogYmxvY2s7XG4gICAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzLXhsKTtcbiAgICBvdmVyZmxvdzogdmlzaWJsZTtcbiAgICBwZXJzcGVjdGl2ZTogNjAwcHg7XG5cbiAgICBAaW5jbHVkZSBjYW4taG92ZXIge1xuICAgICAgJjpob3ZlciAubmF2X19pY29uIHtcbiAgICAgICAgY29sb3I6IHZhcigtLXRlcnJhY290dGEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gICZfX2dsb3cge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBpbnNldDogMDtcbiAgICB6LWluZGV4OiAwO1xuICAgIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cy14bCk7XG4gICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG4gICAgb3BhY2l0eTogMDtcbiAgICB0cmFuc2Zvcm06IHNjYWxlKDAuOCk7XG4gICAgYmFja2dyb3VuZDogcmFkaWFsLWdyYWRpZW50KGNpcmNsZSwgcmdiYSgyMDAsIDk2LCA0MiwgMC4yMikgMCUsIHJnYmEoMjAwLCA5NiwgNDIsIDAuMDYpIDUwJSwgcmdiYSgyMDAsIDk2LCA0MiwgMCkgMTAwJSk7XG4gIH1cblxuICAmX19saW5rIHtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgei1pbmRleDogMTA7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGdhcDogNnB4O1xuICAgIHBhZGRpbmc6IDZweCAxMHB4O1xuICAgIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cy14bCk7XG4gICAgZm9udC1zaXplOiAxNHB4O1xuICAgIGxpbmUtaGVpZ2h0OiAyMHB4O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgICB0cmFuc2Zvcm0tc3R5bGU6IHByZXNlcnZlLTNkO1xuICAgIHRyYW5zaXRpb246IGNvbG9yIDAuMTVzIHZhcigtLWVhc2UtZGVmYXVsdCk7XG5cbiAgICBAaW5jbHVkZSB1cChzbSkge1xuICAgICAgcGFkZGluZzogNnB4IDEycHg7XG4gICAgfVxuXG4gICAgJi0tZnJvbnQge1xuICAgICAgdHJhbnNmb3JtLW9yaWdpbjogY2VudGVyIGJvdHRvbTtcblxuICAgICAgJi5pcy1hY3RpdmUge1xuICAgICAgICBjb2xvcjogdmFyKC0tdGVycmFjb3R0YS10ZXh0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAmLS1iYWNrIHtcbiAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgIGluc2V0OiAwO1xuICAgICAgdHJhbnNmb3JtLW9yaWdpbjogY2VudGVyIHRvcDtcbiAgICAgIHRyYW5zZm9ybTogcm90YXRlWCg5MGRlZyk7XG4gICAgICBvcGFjaXR5OiAwO1xuICAgIH1cbiAgfVxuXG4gICZfX2ljb24ge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgdHJhbnNpdGlvbjogY29sb3IgMC4zcyB2YXIoLS1lYXNlLWRlZmF1bHQpO1xuICB9XG5cbiAgJl9fbGFiZWwge1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtYm9keSk7XG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcblxuICAgIEBpbmNsdWRlIHVwKHNtKSB7XG4gICAgICBkaXNwbGF5OiBpbmxpbmU7XG4gICAgfVxuICB9XG5cbiAgJl9faW5kaWNhdG9yIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgYm90dG9tOiAtNHB4O1xuICAgIHdpZHRoOiAxNnB4O1xuICAgIGhlaWdodDogMnB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDk5OTlweDtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS10ZXJyYWNvdHRhKTtcbiAgICBvcGFjaXR5OiAwO1xuICAgIHRyYW5zZm9ybTogc2NhbGVYKDApO1xuICB9XG59XG4iLCJAdXNlICdzYXNzOm1hcCc7XG5cbi8vIFNhbWUgYnJlYWtwb2ludHMgYXMgdGhlIHJlZmVyZW5jZSAoVGFpbHdpbmQgdjQgZGVmYXVsdHMsIG1pbi13aWR0aCBvbmx5KS5cbiRicmVha3BvaW50czogKFxuICBzbTogNDByZW0sXG4gIG1kOiA0OHJlbSxcbiAgbGc6IDY0cmVtLFxuICB4bDogODByZW0sXG4pO1xuXG5AbWl4aW4gdXAoJGJwKSB7XG4gIEBtZWRpYSAobWluLXdpZHRoOiBtYXAuZ2V0KCRicmVha3BvaW50cywgJGJwKSkge1xuICAgIEBjb250ZW50O1xuICB9XG59XG5cbi8vIEV2ZXJ5IGhvdmVyIHN0eWxlIGxpdmVzIGJlaGluZCAoaG92ZXI6IGhvdmVyKSBzbyB0YXBzIG5ldmVyIGxlYXZlIHN0aWNreSBzdGF0ZXMuXG5AbWl4aW4gY2FuLWhvdmVyIHtcbiAgQG1lZGlhIChob3ZlcjogaG92ZXIpIHtcbiAgICBAY29udGVudDtcbiAgfVxufVxuXG5AbWl4aW4gaG92ZXIge1xuICBAaW5jbHVkZSBjYW4taG92ZXIge1xuICAgICY6aG92ZXIge1xuICAgICAgQGNvbnRlbnQ7XG4gICAgfVxuICB9XG59XG5cbkBtaXhpbiBsaW5lLWNsYW1wKCRsaW5lcykge1xuICBkaXNwbGF5OiAtd2Via2l0LWJveDtcbiAgLXdlYmtpdC1ib3gtb3JpZW50OiB2ZXJ0aWNhbDtcbiAgLXdlYmtpdC1saW5lLWNsYW1wOiAkbGluZXM7XG4gIG92ZXJmbG93OiBoaWRkZW47XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}

/***/ },

/***/ 1011
/*!*****************************************************!*\
  !*** ./src/app/layout/toaster/toaster.component.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ToasterComponent: () => (/* binding */ ToasterComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 9748);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _core_toast_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/toast.service */ 8790);
/* harmony import */ var _shared_icon_icon_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../shared/icon/icon.component */ 1828);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 6124);





function ToasterComponent_ol_1_li_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "li", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("mouseenter", function ToasterComponent_ol_1_li_1_Template_li_mouseenter_0_listener() {
      const view_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.pause(view_r2));
    })("mouseleave", function ToasterComponent_ol_1_li_1_Template_li_mouseleave_0_listener() {
      const view_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.resume(view_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "span", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](2, "app-icon", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "span", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const view_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("is-shown", view_r2.shown);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](view_r2.message);
  }
}
function ToasterComponent_ol_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "ol", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, ToasterComponent_ol_1_li_1_Template, 5, 3, "li", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx_r2.views)("ngForTrackBy", ctx_r2.trackById);
  }
}
const LIFETIME_MS = 4000;
const TRANSITION_MS = 400;
/** Bottom-right notifications styled after the reference's dark sonner theme. */
class ToasterComponent {
  constructor(toasts, zone, cdr) {
    this.toasts = toasts;
    this.zone = zone;
    this.cdr = cdr;
    this.views = [];
  }
  ngOnInit() {
    this.subscription = this.toasts.toasts$.subscribe(list => {
      this.views = this.views.filter(view => list.some(toast => toast.id === view.id));
      for (const toast of list) {
        if (this.views.some(view => view.id === toast.id)) continue;
        const view = {
          ...toast,
          shown: false,
          remaining: LIFETIME_MS,
          startedAt: 0
        };
        this.views.push(view);
        this.startTimer(view);
        // Mount off-screen first so the slide-in transition runs.
        requestAnimationFrame(() => this.zone.run(() => this.update(() => view.shown = true)));
      }
      this.cdr.markForCheck();
    });
  }
  trackById(_, view) {
    return view.id;
  }
  pause(view) {
    clearTimeout(view.timer);
    view.remaining -= Date.now() - view.startedAt;
  }
  resume(view) {
    view.remaining = Math.max(view.remaining, 1000);
    this.startTimer(view);
  }
  startTimer(view) {
    view.startedAt = Date.now();
    view.timer = window.setTimeout(() => this.zone.run(() => this.close(view)), view.remaining);
  }
  close(view) {
    this.update(() => view.shown = false);
    window.setTimeout(() => this.toasts.dismiss(view.id), TRANSITION_MS);
  }
  update(change) {
    change();
    this.cdr.markForCheck();
  }
  ngOnDestroy() {
    this.subscription?.unsubscribe();
    this.views.forEach(view => clearTimeout(view.timer));
  }
  static {
    this.ɵfac = function ToasterComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || ToasterComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_toast_service__WEBPACK_IMPORTED_MODULE_3__.ToastService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.ChangeDetectorRef));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
      type: ToasterComponent,
      selectors: [["app-toaster"]],
      decls: 2,
      vars: 1,
      consts: [["aria-label", "Notifications", "tabindex", "-1", "aria-live", "polite", "aria-relevant", "additions text", "aria-atomic", "false"], ["class", "toaster", 4, "ngIf"], [1, "toaster"], ["class", "toast", "tabindex", "0", 3, "is-shown", "mouseenter", "mouseleave", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["tabindex", "0", 1, "toast", 3, "mouseenter", "mouseleave"], [1, "toast__icon"], ["name", "octagon-x"], [1, "toast__title"]],
      template: function ToasterComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "section", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, ToasterComponent_ol_1_Template, 2, 2, "ol", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.views.length);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgIf, _shared_icon_icon_component__WEBPACK_IMPORTED_MODULE_4__.IconComponent],
      styles: [".toaster[_ngcontent-%COMP%] {\n  position: fixed;\n  right: 24px;\n  bottom: 24px;\n  z-index: 999999999;\n  display: flex;\n  flex-direction: column-reverse;\n  gap: 14px;\n  width: 356px;\n  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, \"Noto Sans\", sans-serif;\n}\n@media (max-width: 600px) {\n  .toaster[_ngcontent-%COMP%] {\n    left: 16px;\n    right: 16px;\n    bottom: 16px;\n    width: auto;\n  }\n}\n\n.toast[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 16px;\n  border: 1px solid var(--%NS%border);\n  border-radius: var(--%NS%radius);\n  background: var(--%NS%card);\n  color: var(--%NS%foreground);\n  font-size: 13px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n  opacity: 0;\n  transform: translateY(100%);\n  transition: transform 0.4s, opacity 0.4s, box-shadow 0.2s;\n}\n.toast.is-shown[_ngcontent-%COMP%] {\n  opacity: 1;\n  transform: translateY(0);\n}\n.toast__icon[_ngcontent-%COMP%] {\n  display: flex;\n  margin-left: -3px;\n  margin-right: 4px;\n}\n.toast__title[_ngcontent-%COMP%] {\n  font-weight: 500;\n  line-height: 1.5;\n}\n@media (prefers-reduced-motion: reduce) {\n  .toast[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvbGF5b3V0L3RvYXN0ZXIvdG9hc3Rlci5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLGVBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGtCQUFBO0VBQ0EsYUFBQTtFQUNBLDhCQUFBO0VBQ0EsU0FBQTtFQUNBLFlBQUE7RUFDQSw4SUFBQTtBQUNGO0FBRUU7RUFaRjtJQWFJLFVBQUE7SUFDQSxXQUFBO0lBQ0EsWUFBQTtJQUNBLFdBQUE7RUFDRjtBQUNGOztBQUVBO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtFQUNBLGFBQUE7RUFDQSwrQkFBQTtFQUNBLDRCQUFBO0VBQ0EsdUJBQUE7RUFDQSx3QkFBQTtFQUNBLGVBQUE7RUFDQSx5Q0FBQTtFQUNBLFVBQUE7RUFDQSwyQkFBQTtFQUNBLHlEQUFBO0FBQ0Y7QUFDRTtFQUNFLFVBQUE7RUFDQSx3QkFBQTtBQUNKO0FBRUU7RUFDRSxhQUFBO0VBQ0EsaUJBQUE7RUFDQSxpQkFBQTtBQUFKO0FBR0U7RUFDRSxnQkFBQTtFQUNBLGdCQUFBO0FBREo7QUFJRTtFQS9CRjtJQWdDSSxnQkFBQTtFQURGO0FBQ0YiLCJzb3VyY2VzQ29udGVudCI6WyIudG9hc3RlciB7XG4gIHBvc2l0aW9uOiBmaXhlZDtcbiAgcmlnaHQ6IDI0cHg7XG4gIGJvdHRvbTogMjRweDtcbiAgei1pbmRleDogOTk5OTk5OTk5O1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uLXJldmVyc2U7XG4gIGdhcDogMTRweDtcbiAgd2lkdGg6IDM1NnB4O1xuICBmb250LWZhbWlseTogdWktc2Fucy1zZXJpZiwgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBCbGlua01hY1N5c3RlbUZvbnQsICdTZWdvZSBVSScsIFJvYm90bywgJ0hlbHZldGljYSBOZXVlJywgQXJpYWwsXG4gICAgJ05vdG8gU2FucycsIHNhbnMtc2VyaWY7XG5cbiAgQG1lZGlhIChtYXgtd2lkdGg6IDYwMHB4KSB7XG4gICAgbGVmdDogMTZweDtcbiAgICByaWdodDogMTZweDtcbiAgICBib3R0b206IDE2cHg7XG4gICAgd2lkdGg6IGF1dG87XG4gIH1cbn1cblxuLnRvYXN0IHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiA2cHg7XG4gIHBhZGRpbmc6IDE2cHg7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJhY2tncm91bmQ6IHZhcigtLWNhcmQpO1xuICBjb2xvcjogdmFyKC0tZm9yZWdyb3VuZCk7XG4gIGZvbnQtc2l6ZTogMTNweDtcbiAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG4gIG9wYWNpdHk6IDA7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgxMDAlKTtcbiAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDAuNHMsIG9wYWNpdHkgMC40cywgYm94LXNoYWRvdyAwLjJzO1xuXG4gICYuaXMtc2hvd24ge1xuICAgIG9wYWNpdHk6IDE7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xuICB9XG5cbiAgJl9faWNvbiB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBtYXJnaW4tbGVmdDogLTNweDtcbiAgICBtYXJnaW4tcmlnaHQ6IDRweDtcbiAgfVxuXG4gICZfX3RpdGxlIHtcbiAgICBmb250LXdlaWdodDogNTAwO1xuICAgIGxpbmUtaGVpZ2h0OiAxLjU7XG4gIH1cblxuICBAbWVkaWEgKHByZWZlcnMtcmVkdWNlZC1tb3Rpb246IHJlZHVjZSkge1xuICAgIHRyYW5zaXRpb246IG5vbmU7XG4gIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ },

/***/ 509
/*!***************************************************!*\
  !*** ./src/app/sections/about/about.component.ts ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AboutComponent: () => (/* binding */ AboutComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../core/gsap */ 653);
/* harmony import */ var _core_media_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/media.service */ 6657);
/* harmony import */ var _core_section_observer_directive__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../core/section-observer.directive */ 6517);
/* harmony import */ var _data_portfolio_data__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../data/portfolio.data */ 3705);
/* harmony import */ var _shared_section_heading_section_heading_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../shared/section-heading/section-heading.component */ 7604);
/* harmony import */ var _shared_text_reveal_directive__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../shared/text-reveal.directive */ 5214);
/* harmony import */ var _avatar_card_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./avatar-card.component */ 7610);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 6124);









const _c0 = ["intro"];
const _c1 = ["builtOn"];
const _c2 = ["highlight"];
const _c3 = ["markerBar"];
function AboutComponent_For_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 17, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const run_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](run_r1.text);
  }
}
function AboutComponent_For_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const run_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](run_r1.text);
  }
}
function AboutComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](0, AboutComponent_For_9_Conditional_0_Template, 3, 1, "span", 17)(1, AboutComponent_For_9_Conditional_1_Template, 2, 1, "span");
  }
  if (rf & 2) {
    const run_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](run_r1.mark ? 0 : 1);
  }
}
function AboutComponent_For_19_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](1, "span", 19, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const run_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](run_r2.text);
  }
}
function AboutComponent_For_19_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const run_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](run_r2.text);
  }
}
function AboutComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](0, AboutComponent_For_19_Conditional_0_Template, 5, 1, "span", 18)(1, AboutComponent_For_19_Conditional_1_Template, 2, 1, "span");
  }
  if (rf & 2) {
    const run_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](run_r2.mark ? 0 : 1);
  }
}
class AboutComponent {
  constructor(zone, media) {
    this.zone = zone;
    this.media = media;
    this.about = _data_portfolio_data__WEBPACK_IMPORTED_MODULE_5__.ABOUT;
    this.profile = _data_portfolio_data__WEBPACK_IMPORTED_MODULE_5__.PROFILE;
    this.avatar = 'assets/images/avatar.webp';
    this.headingLines = ['The Person', 'Behind the Code'];
    this.intro = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('intro', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "intro"
    }] : /* istanbul ignore next */[]));
    this.builtOn = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('builtOn', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "builtOn"
    }] : /* istanbul ignore next */[]));
    this.highlights = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChildren)('highlight', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "highlights"
    }] : /* istanbul ignore next */[]));
    this.markerBars = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChildren)('markerBar', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "markerBars"
    }] : /* istanbul ignore next */[]));
  }
  ngAfterViewInit() {
    const highlights = this.highlights().map(ref => ref.nativeElement);
    const bars = this.markerBars().map(ref => ref.nativeElement);
    if (this.media.reducedMotion.matches) {
      _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.set(bars, {
        scaleX: 1
      });
      return;
    }
    this.zone.runOutsideAngular(() => {
      this.ctx = _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.context(() => {
        // Animating from `inherit` dips through transparent to terracotta and settles on
        // the paragraph colour — the same GSAP call (and result) as the reference.
        _core_gsap__WEBPACK_IMPORTED_MODULE_2__.ScrollTrigger.create({
          trigger: this.intro().nativeElement,
          start: 'top 80%',
          once: true,
          onEnter: () => _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.fromTo(highlights, {
            color: 'inherit',
            scale: 1
          }, {
            color: '#c8602a',
            scale: 1.02,
            duration: 0.3,
            delay: 0.9,
            stagger: 0.08,
            ease: 'power2.out',
            yoyo: true,
            repeat: 1
          })
        });
        _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.fromTo(bars, {
          scaleX: 0
        }, {
          scaleX: 1,
          duration: 0.55,
          ease: 'power3.out',
          stagger: 0.22,
          scrollTrigger: {
            trigger: this.builtOn().nativeElement,
            start: 'top 88%',
            once: true
          }
        });
      });
    });
  }
  ngOnDestroy() {
    this.ctx?.revert();
  }
  static {
    this.ɵfac = function AboutComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || AboutComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_core_media_service__WEBPACK_IMPORTED_MODULE_3__.MediaService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
      type: AboutComponent,
      selectors: [["app-about"]],
      viewQuery: function AboutComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵviewQuerySignal"](ctx.intro, _c0, 5)(ctx.builtOn, _c1, 5)(ctx.highlights, _c2, 5)(ctx.markerBars, _c3, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵqueryAdvance"](4);
        }
      },
      decls: 22,
      vars: 10,
      consts: [["intro", ""], ["builtOn", ""], ["highlight", ""], ["markerBar", ""], ["id", "about", "aria-label", "About \u2014 The Origin", "appSection", "about", 1, "container-site", "section-pad", "about", 3, "sectionThreshold"], [1, "about__grid"], [1, "about__left"], ["kicker", "02 \u00B7 The Origin", 3, "lines"], [1, "about__intro"], ["appTextReveal", ""], [1, "about__lead"], [1, "about__current"], [1, "about__right"], [3, "src", "alt", "initials"], [1, "about__avatar-mobile"], [1, "about__built"], [1, "about__outro"], [1, "about__highlight"], [1, "marker"], ["aria-hidden", "true", 1, "marker__bar"], [1, "marker__text"]],
      template: function AboutComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "section", 4)(1, "div", 5)(2, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](3, "app-section-heading", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "div", 8, 0)(6, "div", 9)(7, "p", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrepeaterCreate"](8, AboutComponent_For_9_Template, 2, 1, null, null, _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrepeaterTrackByIndex"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "p", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "div", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](13, "app-avatar-card", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](14, "div", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](15, "app-avatar-card", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "p", 15, 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrepeaterCreate"](18, AboutComponent_For_19_Template, 2, 1, null, null, _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrepeaterTrackByIndex"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](20, "p", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](21);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("sectionThreshold", 0.5);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("lines", ctx.headingLines);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrepeater"](ctx.about.lead);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx.about.current);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("src", ctx.avatar)("alt", ctx.profile.fullName)("initials", ctx.profile.initials);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("src", ctx.avatar)("alt", ctx.profile.fullName)("initials", ctx.profile.initials);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrepeater"](ctx.about.builtOn);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx.about.outro);
        }
      },
      dependencies: [_shared_section_heading_section_heading_component__WEBPACK_IMPORTED_MODULE_6__.SectionHeadingComponent, _shared_text_reveal_directive__WEBPACK_IMPORTED_MODULE_7__.TextRevealDirective, _core_section_observer_directive__WEBPACK_IMPORTED_MODULE_4__.SectionObserverDirective, _avatar_card_component__WEBPACK_IMPORTED_MODULE_8__.AvatarCardComponent],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n.about__grid[_ngcontent-%COMP%] {\n  display: grid;\n  align-items: start;\n  gap: 48px;\n}\n@media (min-width: 48rem) {\n  .about__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 3fr 2fr;\n    gap: 64px;\n  }\n}\n.about__left[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 32px;\n}\n.about__intro[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.about__lead[_ngcontent-%COMP%] {\n  font-size: 18px;\n  line-height: 1.625;\n  color: var(--%NS%muted-foreground);\n}\n.about__highlight[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--%NS%foreground);\n}\n.about__current[_ngcontent-%COMP%] {\n  font-size: 16px;\n  line-height: 1.625;\n  color: var(--%NS%muted-foreground);\n}\n.about__right[_ngcontent-%COMP%] {\n  display: none;\n}\n@media (min-width: 48rem) {\n  .about__right[_ngcontent-%COMP%] {\n    display: flex;\n    justify-content: flex-end;\n  }\n}\n.about__avatar-mobile[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-top: 40px;\n}\n.about__avatar-mobile[_ngcontent-%COMP%]   app-avatar-card[_ngcontent-%COMP%] {\n  max-width: 260px;\n}\n@media (min-width: 48rem) {\n  .about__avatar-mobile[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.about__built[_ngcontent-%COMP%] {\n  max-width: 672px;\n  margin-top: 48px;\n  font-size: 16px;\n  line-height: 1.625;\n  color: var(--%NS%muted-foreground);\n}\n@media (min-width: 48rem) {\n  .about__built[_ngcontent-%COMP%] {\n    margin-top: 64px;\n    font-size: 18px;\n  }\n}\n.about__outro[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  font-size: 14px;\n  line-height: 20px;\n  font-style: italic;\n  color: rgba(168, 159, 144, 0.5);\n}\n\n.marker[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n  vertical-align: baseline;\n}\n.marker__bar[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: -2px -5px;\n  border-radius: 3px;\n  border: 1px solid rgba(200, 96, 42, 0.28);\n  background: rgba(200, 96, 42, 0.14);\n  transform-origin: left center;\n  transform: scaleX(0);\n  pointer-events: none;\n}\n.marker__text[_ngcontent-%COMP%] {\n  position: relative;\n  font-weight: 600;\n  color: var(--%NS%foreground);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2VjdGlvbnMvYWJvdXQvYWJvdXQuY29tcG9uZW50LnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvc3R5bGVzL19taXhpbnMuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFFQTtFQUNFLGNBQUE7QUFERjs7QUFLRTtFQUNFLGFBQUE7RUFDQSxrQkFBQTtFQUNBLFNBQUE7QUFGSjtBQ0dFO0VESkE7SUFNSSw4QkFBQTtJQUNBLFNBQUE7RUFESjtBQUNGO0FBSUU7RUFDRSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxTQUFBO0FBRko7QUFLRTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLFNBQUE7QUFISjtBQU1FO0VBQ0UsZUFBQTtFQUNBLGtCQUFBO0VBQ0EsOEJBQUE7QUFKSjtBQU9FO0VBQ0UsZ0JBQUE7RUFDQSx3QkFBQTtBQUxKO0FBUUU7RUFDRSxlQUFBO0VBQ0Esa0JBQUE7RUFDQSw4QkFBQTtBQU5KO0FBU0U7RUFDRSxhQUFBO0FBUEo7QUM5QkU7RURvQ0E7SUFJSSxhQUFBO0lBQ0EseUJBQUE7RUFOSjtBQUNGO0FBU0U7RUFDRSxhQUFBO0VBQ0EsdUJBQUE7RUFDQSxnQkFBQTtBQVBKO0FBU0k7RUFDRSxnQkFBQTtBQVBOO0FDNUNFO0VENkNBO0lBVUksYUFBQTtFQVBKO0FBQ0Y7QUFVRTtFQUNFLGdCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxlQUFBO0VBQ0Esa0JBQUE7RUFDQSw4QkFBQTtBQVJKO0FDeERFO0VEMkRBO0lBUUksZ0JBQUE7SUFDQSxlQUFBO0VBUEo7QUFDRjtBQVVFO0VBQ0UsZ0JBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtFQUNBLCtCQUFBO0FBUko7O0FBWUE7RUFDRSxrQkFBQTtFQUNBLHFCQUFBO0VBQ0Esd0JBQUE7QUFURjtBQVdFO0VBQ0Usa0JBQUE7RUFDQSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0EseUNBQUE7RUFDQSxtQ0FBQTtFQUNBLDZCQUFBO0VBQ0Esb0JBQUE7RUFDQSxvQkFBQTtBQVRKO0FBWUU7RUFDRSxrQkFBQTtFQUNBLGdCQUFBO0VBQ0Esd0JBQUE7QUFWSiIsInNvdXJjZXNDb250ZW50IjpbIkB1c2UgJ21peGlucycgYXMgKjtcblxuOmhvc3Qge1xuICBkaXNwbGF5OiBibG9jaztcbn1cblxuLmFib3V0IHtcbiAgJl9fZ3JpZCB7XG4gICAgZGlzcGxheTogZ3JpZDtcbiAgICBhbGlnbi1pdGVtczogc3RhcnQ7XG4gICAgZ2FwOiA0OHB4O1xuXG4gICAgQGluY2x1ZGUgdXAobWQpIHtcbiAgICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogM2ZyIDJmcjtcbiAgICAgIGdhcDogNjRweDtcbiAgICB9XG4gIH1cblxuICAmX19sZWZ0IHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgZ2FwOiAzMnB4O1xuICB9XG5cbiAgJl9faW50cm8ge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBnYXA6IDIwcHg7XG4gIH1cblxuICAmX19sZWFkIHtcbiAgICBmb250LXNpemU6IDE4cHg7XG4gICAgbGluZS1oZWlnaHQ6IDEuNjI1O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgfVxuXG4gICZfX2hpZ2hsaWdodCB7XG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICBjb2xvcjogdmFyKC0tZm9yZWdyb3VuZCk7XG4gIH1cblxuICAmX19jdXJyZW50IHtcbiAgICBmb250LXNpemU6IDE2cHg7XG4gICAgbGluZS1oZWlnaHQ6IDEuNjI1O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgfVxuXG4gICZfX3JpZ2h0IHtcbiAgICBkaXNwbGF5OiBub25lO1xuXG4gICAgQGluY2x1ZGUgdXAobWQpIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtZW5kO1xuICAgIH1cbiAgfVxuXG4gICZfX2F2YXRhci1tb2JpbGUge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgbWFyZ2luLXRvcDogNDBweDtcblxuICAgIGFwcC1hdmF0YXItY2FyZCB7XG4gICAgICBtYXgtd2lkdGg6IDI2MHB4O1xuICAgIH1cblxuICAgIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgICBkaXNwbGF5OiBub25lO1xuICAgIH1cbiAgfVxuXG4gICZfX2J1aWx0IHtcbiAgICBtYXgtd2lkdGg6IDY3MnB4O1xuICAgIG1hcmdpbi10b3A6IDQ4cHg7XG4gICAgZm9udC1zaXplOiAxNnB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxLjYyNTtcbiAgICBjb2xvcjogdmFyKC0tbXV0ZWQtZm9yZWdyb3VuZCk7XG5cbiAgICBAaW5jbHVkZSB1cChtZCkge1xuICAgICAgbWFyZ2luLXRvcDogNjRweDtcbiAgICAgIGZvbnQtc2l6ZTogMThweDtcbiAgICB9XG4gIH1cblxuICAmX19vdXRybyB7XG4gICAgbWFyZ2luLXRvcDogMjBweDtcbiAgICBmb250LXNpemU6IDE0cHg7XG4gICAgbGluZS1oZWlnaHQ6IDIwcHg7XG4gICAgZm9udC1zdHlsZTogaXRhbGljO1xuICAgIGNvbG9yOiByZ2JhKDE2OCwgMTU5LCAxNDQsIDAuNSk7XG4gIH1cbn1cblxuLm1hcmtlciB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICB2ZXJ0aWNhbC1hbGlnbjogYmFzZWxpbmU7XG5cbiAgJl9fYmFyIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgaW5zZXQ6IC0ycHggLTVweDtcbiAgICBib3JkZXItcmFkaXVzOiAzcHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyMDAsIDk2LCA0MiwgMC4yOCk7XG4gICAgYmFja2dyb3VuZDogcmdiYSgyMDAsIDk2LCA0MiwgMC4xNCk7XG4gICAgdHJhbnNmb3JtLW9yaWdpbjogbGVmdCBjZW50ZXI7XG4gICAgdHJhbnNmb3JtOiBzY2FsZVgoMCk7XG4gICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG4gIH1cblxuICAmX190ZXh0IHtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICBjb2xvcjogdmFyKC0tZm9yZWdyb3VuZCk7XG4gIH1cbn1cbiIsIkB1c2UgJ3Nhc3M6bWFwJztcblxuLy8gU2FtZSBicmVha3BvaW50cyBhcyB0aGUgcmVmZXJlbmNlIChUYWlsd2luZCB2NCBkZWZhdWx0cywgbWluLXdpZHRoIG9ubHkpLlxuJGJyZWFrcG9pbnRzOiAoXG4gIHNtOiA0MHJlbSxcbiAgbWQ6IDQ4cmVtLFxuICBsZzogNjRyZW0sXG4gIHhsOiA4MHJlbSxcbik7XG5cbkBtaXhpbiB1cCgkYnApIHtcbiAgQG1lZGlhIChtaW4td2lkdGg6IG1hcC5nZXQoJGJyZWFrcG9pbnRzLCAkYnApKSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuLy8gRXZlcnkgaG92ZXIgc3R5bGUgbGl2ZXMgYmVoaW5kIChob3ZlcjogaG92ZXIpIHNvIHRhcHMgbmV2ZXIgbGVhdmUgc3RpY2t5IHN0YXRlcy5cbkBtaXhpbiBjYW4taG92ZXIge1xuICBAbWVkaWEgKGhvdmVyOiBob3Zlcikge1xuICAgIEBjb250ZW50O1xuICB9XG59XG5cbkBtaXhpbiBob3ZlciB7XG4gIEBpbmNsdWRlIGNhbi1ob3ZlciB7XG4gICAgJjpob3ZlciB7XG4gICAgICBAY29udGVudDtcbiAgICB9XG4gIH1cbn1cblxuQG1peGluIGxpbmUtY2xhbXAoJGxpbmVzKSB7XG4gIGRpc3BsYXk6IC13ZWJraXQtYm94O1xuICAtd2Via2l0LWJveC1vcmllbnQ6IHZlcnRpY2FsO1xuICAtd2Via2l0LWxpbmUtY2xhbXA6ICRsaW5lcztcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ },

/***/ 7610
/*!*********************************************************!*\
  !*** ./src/app/sections/about/avatar-card.component.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AvatarCardComponent: () => (/* binding */ AvatarCardComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../core/gsap */ 653);
/* harmony import */ var _core_media_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/media.service */ 6657);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 6124);




const _c0 = ["card"];
function AvatarCardComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementStart"](0, "img", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomListener"]("load", function AvatarCardComponent_Conditional_5_Template_img_load_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.loaded.set(true));
    })("error", function AvatarCardComponent_Conditional_5_Template_img_error_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.failed.set(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("is-loaded", ctx_r1.loaded());
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomProperty"]("src", ctx_r1.src())("alt", ctx_r1.alt());
  }
}
/** Square portrait with an initials placeholder that shows until (or unless) the photo loads. */
class AvatarCardComponent {
  constructor(zone, media) {
    this.zone = zone;
    this.media = media;
    this.src = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(/* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "src"
    }] : /* istanbul ignore next */[]));
    this.alt = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(/* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "alt"
    }] : /* istanbul ignore next */[]));
    this.initials = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(/* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "initials"
    }] : /* istanbul ignore next */[]));
    this.loaded = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "loaded"
    }] : /* istanbul ignore next */[]));
    this.failed = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "failed"
    }] : /* istanbul ignore next */[]));
    this.card = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('card', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "card"
    }] : /* istanbul ignore next */[]));
  }
  ngAfterViewInit() {
    const card = this.card().nativeElement;
    if (this.media.reducedMotion.matches) return;
    this.zone.runOutsideAngular(() => {
      this.ctx = _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.context(() => {
        _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.fromTo(card, {
          y: 32,
          opacity: 0
        }, {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 75%'
          }
        });
      });
    });
  }
  ngOnDestroy() {
    this.ctx?.revert();
  }
  static {
    this.ɵfac = function AvatarCardComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || AvatarCardComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_core_media_service__WEBPACK_IMPORTED_MODULE_3__.MediaService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
      type: AvatarCardComponent,
      selectors: [["app-avatar-card"]],
      viewQuery: function AvatarCardComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuerySignal"](ctx.card, _c0, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryAdvance"]();
        }
      },
      inputs: {
        src: [1, "src"],
        alt: [1, "alt"],
        initials: [1, "initials"]
      },
      decls: 6,
      vars: 3,
      consts: [["card", ""], [1, "avatar"], [1, "avatar__placeholder"], ["width", "400", "height", "400", "loading", "lazy", "decoding", "async", 1, "avatar__img", 3, "is-loaded", "src", "alt"], ["width", "400", "height", "400", "loading", "lazy", "decoding", "async", 1, "avatar__img", 3, "load", "error", "src", "alt"]],
      template: function AvatarCardComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementStart"](0, "div", 1, 0)(2, "div", 2)(3, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditionalCreate"](5, AvatarCardComponent_Conditional_5_Template, 1, 4, "img", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdomElementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵattribute"]("aria-hidden", ctx.loaded());
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx.initials());
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditional"](!ctx.failed() ? 5 : -1);
        }
      },
      styles: ["[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  max-width: 400px;\n}\n\n.avatar[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 1/1;\n  overflow: hidden;\n  border-radius: 14.4px;\n}\n\n.avatar__placeholder[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #2a3240;\n}\n\n.avatar__placeholder[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 72px;\n  line-height: 1;\n  font-weight: 700;\n  color: #c8602a;\n  -webkit-user-select: none;\n          user-select: none;\n}\n\n.avatar__img[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  opacity: 0;\n  transition: opacity 0.4s ease;\n}\n\n.avatar__img.is-loaded[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2VjdGlvbnMvYWJvdXQvYXZhdGFyLWNhcmQuY29tcG9uZW50LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUNNO0VBQ0UsY0FBQTtFQUNBLFdBQUE7RUFDQSxnQkFBQTtBQUFSOztBQUVNO0VBQ0Usa0JBQUE7RUFDQSxXQUFBO0VBQ0EsaUJBQUE7RUFDQSxnQkFBQTtFQUNBLHFCQUFBO0FBQ1I7O0FBQ007RUFDRSxrQkFBQTtFQUNBLFFBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtFQUNBLG1CQUFBO0FBRVI7O0FBQU07RUFDRSxnQ0FBQTtFQUNBLGVBQUE7RUFDQSxjQUFBO0VBQ0EsZ0JBQUE7RUFDQSxjQUFBO0VBQ0EseUJBQUE7VUFBQSxpQkFBQTtBQUdSOztBQURNO0VBQ0Usa0JBQUE7RUFDQSxRQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxpQkFBQTtFQUNBLFVBQUE7RUFDQSw2QkFBQTtBQUlSOztBQUZNO0VBQ0UsVUFBQTtBQUtSIiwic291cmNlc0NvbnRlbnQiOlsiXG4gICAgICA6aG9zdCB7XG4gICAgICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgbWF4LXdpZHRoOiA0MDBweDtcbiAgICAgIH1cbiAgICAgIC5hdmF0YXIge1xuICAgICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgICBhc3BlY3QtcmF0aW86IDEgLyAxO1xuICAgICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgICBib3JkZXItcmFkaXVzOiAxNC40cHg7XG4gICAgICB9XG4gICAgICAuYXZhdGFyX19wbGFjZWhvbGRlciB7XG4gICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgICAgaW5zZXQ6IDA7XG4gICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgICAgICBiYWNrZ3JvdW5kOiAjMmEzMjQwO1xuICAgICAgfVxuICAgICAgLmF2YXRhcl9fcGxhY2Vob2xkZXIgc3BhbiB7XG4gICAgICAgIGZvbnQtZmFtaWx5OiB2YXIoLS1mb250LWRpc3BsYXkpO1xuICAgICAgICBmb250LXNpemU6IDcycHg7XG4gICAgICAgIGxpbmUtaGVpZ2h0OiAxO1xuICAgICAgICBmb250LXdlaWdodDogNzAwO1xuICAgICAgICBjb2xvcjogI2M4NjAyYTtcbiAgICAgICAgdXNlci1zZWxlY3Q6IG5vbmU7XG4gICAgICB9XG4gICAgICAuYXZhdGFyX19pbWcge1xuICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgIGluc2V0OiAwO1xuICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgaGVpZ2h0OiAxMDAlO1xuICAgICAgICBvYmplY3QtZml0OiBjb3ZlcjtcbiAgICAgICAgb3BhY2l0eTogMDtcbiAgICAgICAgdHJhbnNpdGlvbjogb3BhY2l0eSAwLjRzIGVhc2U7XG4gICAgICB9XG4gICAgICAuYXZhdGFyX19pbWcuaXMtbG9hZGVkIHtcbiAgICAgICAgb3BhY2l0eTogMTtcbiAgICAgIH1cbiAgICAiXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}

/***/ },

/***/ 4805
/*!*******************************************************!*\
  !*** ./src/app/sections/contact/contact.component.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ContactComponent: () => (/* binding */ ContactComponent)
/* harmony export */ });
/* harmony import */ var F_Freelancing_portfolio_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/asyncToGenerator.js */ 5386);
/* harmony import */ var F_Freelancing_portfolio_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(F_Freelancing_portfolio_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 9748);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../core/gsap */ 653);
/* harmony import */ var _core_media_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../core/media.service */ 6657);
/* harmony import */ var _core_section_observer_directive__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../core/section-observer.directive */ 6517);
/* harmony import */ var _core_toast_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../core/toast.service */ 8790);
/* harmony import */ var _data_portfolio_data__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../data/portfolio.data */ 3705);
/* harmony import */ var _data_site_config__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../data/site.config */ 642);
/* harmony import */ var _shared_icon_icon_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../shared/icon/icon.component */ 1828);
/* harmony import */ var _shared_magnetic_directive__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../shared/magnetic.directive */ 7321);
/* harmony import */ var _shared_section_heading_section_heading_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../shared/section-heading/section-heading.component */ 7604);
/* harmony import */ var _shared_text_reveal_directive__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../shared/text-reveal.directive */ 5214);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 6124);
















const _c0 = ["stage"];
const _c1 = ["formEl"];
const _c2 = ["doneEl"];
function ContactComponent_For_19_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1, "\u00B7");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
}
function ContactComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "a", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](2, ContactComponent_For_19_Conditional_2_Template, 2, 0, "span", 27);
  }
  if (rf & 2) {
    const phone_r1 = ctx.$implicit;
    const ɵ$index_33_r2 = ctx.$index;
    const ɵ$count_33_r3 = ctx.$count;
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("href", phone_r1.href, _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](phone_r1.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](!(ɵ$index_33_r2 === ɵ$count_33_r3 - 1) ? 2 : -1);
  }
}
function ContactComponent_Conditional_30_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "p", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1, " Nothing opened? Write to ");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](2, "a", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](4, ". ");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("href", "mailto:" + ctx_r3.profile.email, _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](ctx_r3.profile.email);
  }
}
function ContactComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "span", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](1, "app-icon", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](2, "h3", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](4, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](6, ContactComponent_Conditional_30_Conditional_6_Template, 5, 2, "p", 32);
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](ctx_r3.done().title);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](ctx_r3.done().text);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](ctx_r3.done().viaEmailApp ? 6 : -1);
  }
}
function ContactComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "p", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](ctx_r3.errors.name);
  }
}
function ContactComponent_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "p", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](ctx_r3.errors.email);
  }
}
function ContactComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "p", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](ctx_r3.errors.message);
  }
}
function ContactComponent_Conditional_48_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainer"](0);
  }
}
function ContactComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](1, ContactComponent_Conditional_48_ng_container_1_Template, 1, 0, "ng-container", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    const submitButton_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵreference"](51);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngTemplateOutlet", submitButton_r5);
  }
}
function ContactComponent_Conditional_49_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementContainer"](0);
  }
}
function ContactComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](0, ContactComponent_Conditional_49_ng_container_0_Template, 1, 0, "ng-container", 33);
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    const submitButton_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵreference"](51);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("ngTemplateOutlet", submitButton_r5);
  }
}
function ContactComponent_ng_template_50_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](1, "svg", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](2, "circle", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](3, " Sending\u2026 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
}
function ContactComponent_ng_template_50_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](1, "Send it \u2192");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
}
function ContactComponent_ng_template_50_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](1, ContactComponent_ng_template_50_Conditional_1_Template, 4, 0, "span", 35)(2, ContactComponent_ng_template_50_Conditional_2_Template, 2, 0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("disabled", ctx_r3.sending());
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](ctx_r3.sending() ? 1 : 2);
  }
}
const EMAIL_PATTERN = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/;
/** Same rules as the reference: plain length checks (empty fails too) and its email pattern. */
function minLength(length) {
  return control => String(control.value ?? '').length >= length ? null : {
    minLength: true
  };
}
function email(control) {
  return EMAIL_PATTERN.test(String(control.value ?? '')) ? null : {
    email: true
  };
}
class ContactComponent {
  constructor(zone, cdr, media, toasts) {
    this.zone = zone;
    this.cdr = cdr;
    this.media = media;
    this.toasts = toasts;
    this.profile = _data_portfolio_data__WEBPACK_IMPORTED_MODULE_9__.PROFILE;
    this.headingLines = ["Let's Build", 'Something'];
    this.errors = {
      name: 'Name must be at least 2 characters',
      email: 'Enter a valid email address',
      message: 'Message must be at least 10 characters'
    };
    this.form = new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroup({
      name: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl('', {
        nonNullable: true,
        validators: minLength(2)
      }),
      email: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl('', {
        nonNullable: true,
        validators: email
      }),
      message: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl('', {
        nonNullable: true,
        validators: minLength(10)
      })
    });
    /** Errors only show once the visitor has tried to send. */
    this.submitted = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(false, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "submitted"
    }] : /* istanbul ignore next */[]));
    this.sending = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(false, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "sending"
    }] : /* istanbul ignore next */[]));
    this.done = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.signal)(null, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "done"
    }] : /* istanbul ignore next */[]));
    this.stage = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.viewChild)('stage', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "stage"
    }] : /* istanbul ignore next */[]));
    this.formEl = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.viewChild)('formEl', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "formEl"
    }] : /* istanbul ignore next */[]));
    this.doneEl = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.viewChild)('doneEl', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "doneEl"
    }] : /* istanbul ignore next */[]));
    this.hoverNone = media.hoverNone.matches;
  }
  showError(field) {
    return this.submitted() && this.form.controls[field].invalid;
  }
  submit() {
    var _this = this;
    return F_Freelancing_portfolio_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0___default()(function* () {
      _this.submitted.set(true);
      if (_this.form.invalid) {
        const first = ['name', 'email', 'message'].find(field => _this.form.controls[field].invalid);
        _this.formEl().nativeElement.querySelector(`#${first}`)?.focus();
        return;
      }
      const {
        name,
        email: from,
        message
      } = _this.form.getRawValue();
      if (!_data_site_config__WEBPACK_IMPORTED_MODULE_10__.SITE_CONFIG.contactEndpoint) {
        // No backend: hand the message to the visitor's email app instead of pretending to send it.
        const subject = `Portfolio enquiry from ${name}`;
        const body = `${message}\n\n— ${name} (${from})`;
        window.location.href = `mailto:${_this.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        _this.done.set({
          title: 'Almost there.',
          text: 'Your email app should open with the message ready — just press send.',
          viaEmailApp: true
        });
        return;
      }
      _this.sending.set(true);
      _this.form.disable();
      try {
        const response = yield fetch(_data_site_config__WEBPACK_IMPORTED_MODULE_10__.SITE_CONFIG.contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name,
            email: from,
            message
          })
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        _this.done.set({
          title: 'Message sent.',
          text: "I'll be in touch soon.",
          viaEmailApp: false
        });
      } catch {
        _this.toasts.error("Couldn't send your message. Please try emailing directly.");
        _this.sending.set(false);
        _this.form.enable();
        _this.cdr.markForCheck();
      }
    })();
  }
  /** Swap the form for the confirmation panel, keeping the column's height so nothing jumps. */
  finish(done) {
    this.done.set(done);
    this.cdr.markForCheck();
    const stage = this.stage().nativeElement;
    const form = this.formEl().nativeElement;
    const panel = this.doneEl().nativeElement;
    stage.style.minHeight = `${form.offsetHeight}px`;
    if (this.media.reducedMotion.matches) {
      form.style.display = 'none';
      panel.style.opacity = '1';
      panel.style.pointerEvents = 'auto';
      return;
    }
    this.zone.runOutsideAngular(() => {
      _core_gsap__WEBPACK_IMPORTED_MODULE_5__.gsap.to(form, {
        opacity: 0,
        y: -20,
        duration: 0.5,
        ease: 'power3.out',
        onComplete: () => {
          form.style.display = 'none';
          panel.style.pointerEvents = 'auto';
          _core_gsap__WEBPACK_IMPORTED_MODULE_5__.gsap.fromTo(panel, {
            opacity: 0,
            y: 20
          }, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out'
          });
        }
      });
    });
  }
  static {
    this.ɵfac = function ContactComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || ContactComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_core_media_service__WEBPACK_IMPORTED_MODULE_6__.MediaService), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdirectiveInject"](_core_toast_service__WEBPACK_IMPORTED_MODULE_8__.ToastService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdefineComponent"]({
      type: ContactComponent,
      selectors: [["app-contact"]],
      viewQuery: function ContactComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵviewQuerySignal"](ctx.stage, _c0, 5)(ctx.formEl, _c1, 5)(ctx.doneEl, _c2, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵqueryAdvance"](3);
        }
      },
      decls: 52,
      vars: 17,
      consts: [["stage", ""], ["doneEl", ""], ["formEl", ""], ["submitButton", ""], ["id", "contact", "aria-label", "Contact \u2014 The Next Step", "appSection", "contact", 1, "container-site", "contact", 3, "sectionThreshold"], [1, "contact__grid"], [1, "contact__left"], ["kicker", "06 \u00B7 The Next Step", 3, "lines"], ["appTextReveal", "", 1, "contact__intro"], [1, "contact__text"], [1, "contact__details"], [1, "contact__detail"], [3, "href"], [1, "contact__stage"], ["aria-live", "polite", 1, "contact__done"], ["novalidate", "", 1, "contact__form", 3, "ngSubmit", "formGroup"], [1, "field"], ["for", "name"], ["id", "name", "type", "text", "formControlName", "name", "placeholder", "Your name", "autocomplete", "name"], ["id", "name-error", 1, "field__error"], ["for", "email"], ["id", "email", "type", "email", "formControlName", "email", "placeholder", "your@email.com", "autocomplete", "email"], ["id", "email-error", 1, "field__error"], ["for", "message"], ["id", "message", "rows", "5", "formControlName", "message", "placeholder", "What are you working on?"], ["id", "message-error", 1, "field__error"], ["appMagnetic", "", 1, "contact__magnetic"], [1, "contact__sep"], ["aria-hidden", "true", 1, "contact__done-icon"], ["name", "mail-check"], [1, "contact__done-title"], [1, "contact__done-text"], [1, "contact__done-note"], [4, "ngTemplateOutlet"], ["type", "submit", 1, "contact__submit", 3, "disabled"], [1, "contact__sending"], ["viewBox", "0 0 24 24", "width", "16", "height", "16", "fill", "none", "aria-hidden", "true"], ["cx", "12", "cy", "12", "r", "10", "stroke", "currentColor", "stroke-width", "3", "stroke-dasharray", "31.4", "stroke-linecap", "round"]],
      template: function ContactComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](0, "section", 4)(1, "div", 5)(2, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelement"](3, "app-section-heading", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](4, "div", 8)(5, "p", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](6, " Whether you have a project in mind, want to collaborate, or just want to talk craft \u2014 I'd love to hear from you. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](7, "dl", 10)(8, "div", 11)(9, "dt");
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](10, "Email");
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](11, "dd")(12, "a", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](13);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](14, "div", 11)(15, "dt");
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](16, "Phone");
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](17, "dd");
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrepeaterCreate"](18, ContactComponent_For_19_Template, 3, 3, null, null, _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrepeaterTrackByIdentity"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](20, "div", 11)(21, "dt");
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](22, "Based in");
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](23, "dd");
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](24);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](25, "div")(26, "div", 13, 0)(28, "div", 14, 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](30, ContactComponent_Conditional_30_Template, 7, 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](31, "form", 15, 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵlistener"]("ngSubmit", function ContactComponent_Template_form_ngSubmit_31_listener() {
            return ctx.submit();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](33, "div", 16)(34, "label", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](35, "Name");
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](36, "input", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵcontrolCreate"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](37, ContactComponent_Conditional_37_Template, 2, 1, "p", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](38, "div", 16)(39, "label", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](40, "Email");
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](41, "input", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵcontrolCreate"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](42, ContactComponent_Conditional_42_Template, 2, 1, "p", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](43, "div", 16)(44, "label", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtext"](45, "Message");
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementStart"](46, "textarea", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵcontrolCreate"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](47, ContactComponent_Conditional_47_Template, 2, 1, "p", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditionalCreate"](48, ContactComponent_Conditional_48_Template, 2, 1, "div", 26)(49, ContactComponent_Conditional_49_Template, 1, 1, "ng-container");
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplate"](50, ContactComponent_ng_template_50_Template, 3, 2, "ng-template", null, 3, _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵelementEnd"]()()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("sectionThreshold", 0.3);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("lines", ctx.headingLines);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("href", "mailto:" + ctx.profile.email, _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵsanitizeUrl"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](ctx.profile.email);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrepeater"](ctx.profile.phones);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵtextInterpolate"](ctx.profile.location);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](ctx.done() ? 30 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵattribute"]("aria-invalid", ctx.showError("name"))("aria-describedby", ctx.showError("name") ? "name-error" : null);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵcontrol"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](ctx.showError("name") ? 37 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵattribute"]("aria-invalid", ctx.showError("email"))("aria-describedby", ctx.showError("email") ? "email-error" : null);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵcontrol"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](ctx.showError("email") ? 42 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵattribute"]("aria-invalid", ctx.showError("message"))("aria-describedby", ctx.showError("message") ? "message-error" : null);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵcontrol"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](ctx.showError("message") ? 47 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵconditional"](!ctx.hoverNone ? 48 : 49);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.NgTemplateOutlet, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControlName, _shared_icon_icon_component__WEBPACK_IMPORTED_MODULE_11__.IconComponent, _shared_magnetic_directive__WEBPACK_IMPORTED_MODULE_12__.MagneticDirective, _shared_section_heading_section_heading_component__WEBPACK_IMPORTED_MODULE_13__.SectionHeadingComponent, _core_section_observer_directive__WEBPACK_IMPORTED_MODULE_7__.SectionObserverDirective, _shared_text_reveal_directive__WEBPACK_IMPORTED_MODULE_14__.TextRevealDirective],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n.contact[_ngcontent-%COMP%] {\n  padding-top: 96px;\n  padding-bottom: 96px;\n}\n@media (min-width: 48rem) {\n  .contact[_ngcontent-%COMP%] {\n    padding-top: 160px;\n    padding-bottom: 160px;\n  }\n}\n.contact__grid[_ngcontent-%COMP%] {\n  display: grid;\n  align-items: start;\n  gap: 48px;\n}\n@media (min-width: 48rem) {\n  .contact__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 9fr 11fr;\n    gap: 80px;\n  }\n}\n.contact__left[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 32px;\n}\n.contact__intro[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.contact__text[_ngcontent-%COMP%] {\n  line-height: 1.625;\n  color: var(--%NS%muted-foreground);\n}\n.contact__details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.contact__detail[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.contact__detail[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 12px;\n  line-height: 16px;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n  color: var(--%NS%muted-foreground);\n}\n.contact__detail[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  font-size: 16px;\n  line-height: 1.625;\n  color: var(--%NS%foreground);\n  overflow-wrap: anywhere;\n}\n.contact__detail[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  transition: color 0.2s var(--%NS%ease-default);\n}\n@media (hover: hover) {\n  .contact__detail[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n    color: var(--%NS%terracotta-text);\n  }\n}\n.contact__sep[_ngcontent-%COMP%] {\n  margin: 0 8px;\n  color: rgba(168, 159, 144, 0.5);\n}\n.contact__stage[_ngcontent-%COMP%] {\n  position: relative;\n}\n.contact__done[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 16px;\n  text-align: center;\n  opacity: 0;\n  pointer-events: none;\n}\n.contact__done-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%terracotta);\n  --%NS%icon-size: 36px;\n}\n.contact__done-title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 24px;\n  line-height: 32px;\n  font-weight: 700;\n  color: var(--%NS%foreground);\n}\n.contact__done-text[_ngcontent-%COMP%] {\n  color: var(--%NS%muted-foreground);\n}\n.contact__done-note[_ngcontent-%COMP%] {\n  font-size: 14px;\n  line-height: 20px;\n  color: var(--%NS%muted-foreground);\n}\n.contact__done-note[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--%NS%terracotta-text);\n  overflow-wrap: anywhere;\n}\n.contact__form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.contact__magnetic[_ngcontent-%COMP%] {\n  display: inline-block;\n}\n.contact__submit[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 14px 24px;\n  border-radius: 9999px;\n  background: var(--%NS%terracotta-button);\n  font-family: var(--%NS%font-body);\n  font-size: 14px;\n  line-height: 20px;\n  font-weight: 500;\n  color: var(--%NS%foreground);\n  transition: color, background-color, border-color;\n  transition-duration: 0.2s;\n  transition-timing-function: var(--%NS%ease-default);\n}\n@media (hover: hover) {\n  .contact__submit[_ngcontent-%COMP%]:hover {\n    background: var(--%NS%terracotta-button-hover);\n  }\n}\n.contact__submit[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.contact__submit[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--%NS%terracotta);\n}\n.contact__sending[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n}\n.contact__sending[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  animation: spin 1s linear infinite;\n}\n\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 12px;\n  line-height: 16px;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n  color: var(--%NS%muted-foreground);\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px 16px;\n  border: 1px solid var(--%NS%border);\n  border-radius: var(--%NS%radius-xl);\n  background: var(--%NS%card);\n  font-family: var(--%NS%font-body);\n  font-size: 14px;\n  line-height: 20px;\n  color: var(--%NS%foreground);\n  transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke;\n  transition-duration: 0.2s;\n  transition-timing-function: var(--%NS%ease-default);\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder, \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]::placeholder {\n  color: var(--%NS%muted-foreground);\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--%NS%terracotta);\n  box-shadow: 0 0 0 1px rgba(200, 96, 42, 0.4);\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:disabled, \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  resize: none;\n}\n.field__error[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 12px;\n  line-height: 16px;\n  color: var(--%NS%danger);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2VjdGlvbnMvY29udGFjdC9jb250YWN0LmNvbXBvbmVudC5zY3NzIiwid2VicGFjazovLy4vc3JjL3N0eWxlcy9fbWl4aW5zLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBRUE7RUFDRSxjQUFBO0FBREY7O0FBSUE7RUFDRSxpQkFBQTtFQUNBLG9CQUFBO0FBREY7QUNJRTtFRExGO0lBS0ksa0JBQUE7SUFDQSxxQkFBQTtFQUFGO0FBQ0Y7QUFFRTtFQUNFLGFBQUE7RUFDQSxrQkFBQTtFQUNBLFNBQUE7QUFBSjtBQ1BFO0VESUE7SUFNSSwrQkFBQTtJQUNBLFNBQUE7RUFDSjtBQUNGO0FBRUU7RUFDRSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxTQUFBO0FBQUo7QUFHRTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLFNBQUE7QUFESjtBQUlFO0VBQ0Usa0JBQUE7RUFDQSw4QkFBQTtBQUZKO0FBS0U7RUFDRSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxTQUFBO0FBSEo7QUFNRTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLFFBQUE7QUFKSjtBQU1JO0VBQ0UsNkJBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxxQkFBQTtFQUNBLHlCQUFBO0VBQ0EsOEJBQUE7QUFKTjtBQU9JO0VBQ0UsZUFBQTtFQUNBLGtCQUFBO0VBQ0Esd0JBQUE7RUFDQSx1QkFBQTtBQUxOO0FBUUk7RUFDRSwwQ0FBQTtBQU5OO0FDL0NFO0VBT0U7SURpREksNkJBQUE7RUFMTjtBQUNGO0FBU0U7RUFDRSxhQUFBO0VBQ0EsK0JBQUE7QUFQSjtBQVVFO0VBQ0Usa0JBQUE7QUFSSjtBQVdFO0VBQ0Usa0JBQUE7RUFDQSxRQUFBO0VBQ0EsYUFBQTtFQUNBLHNCQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtFQUNBLFNBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7RUFDQSxvQkFBQTtBQVRKO0FBWUU7RUFDRSx3QkFBQTtFQUNBLGlCQUFBO0FBVko7QUFhRTtFQUNFLGdDQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSx3QkFBQTtBQVhKO0FBY0U7RUFDRSw4QkFBQTtBQVpKO0FBZUU7RUFDRSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSw4QkFBQTtBQWJKO0FBZUk7RUFDRSw2QkFBQTtFQUNBLHVCQUFBO0FBYk47QUFpQkU7RUFDRSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxTQUFBO0FBZko7QUFrQkU7RUFDRSxxQkFBQTtBQWhCSjtBQW1CRTtFQUNFLFdBQUE7RUFDQSxrQkFBQTtFQUNBLHFCQUFBO0VBQ0Esb0NBQUE7RUFDQSw2QkFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLGdCQUFBO0VBQ0Esd0JBQUE7RUFDQSxpREFBQTtFQUNBLHlCQUFBO0VBQ0EsK0NBQUE7QUFqQko7QUNwSEU7RUFPRTtJRGlJRSwwQ0FBQTtFQWhCSjtBQUNGO0FBa0JJO0VBQ0UsWUFBQTtFQUNBLG1CQUFBO0FBaEJOO0FBbUJJO0VBQ0UsYUFBQTtFQUNBLHVEQUFBO0FBakJOO0FBcUJFO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSxRQUFBO0FBbkJKO0FBcUJJO0VBQ0Usa0NBQUE7QUFuQk47O0FBd0JBO0VBQ0UsYUFBQTtFQUNBLHNCQUFBO0VBQ0EsUUFBQTtBQXJCRjtBQXVCRTtFQUNFLDZCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0EscUJBQUE7RUFDQSx5QkFBQTtFQUNBLDhCQUFBO0FBckJKO0FBd0JFOztFQUVFLFdBQUE7RUFDQSxrQkFBQTtFQUNBLCtCQUFBO0VBQ0EsK0JBQUE7RUFDQSx1QkFBQTtFQUNBLDZCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0Esd0JBQUE7RUFDQSw4R0FBQTtFQUNBLHlCQUFBO0VBQ0EsK0NBQUE7QUF0Qko7QUF3Qkk7O0VBQ0UsOEJBQUE7QUFyQk47QUF3Qkk7O0VBQ0UsYUFBQTtFQUNBLCtCQUFBO0VBQ0EsNENBQUE7QUFyQk47QUF3Qkk7O0VBQ0UsWUFBQTtFQUNBLG1CQUFBO0FBckJOO0FBeUJFO0VBQ0UsWUFBQTtBQXZCSjtBQTBCRTtFQUNFLDZCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0Esb0JBQUE7QUF4QkoiLCJzb3VyY2VzQ29udGVudCI6WyJAdXNlICdtaXhpbnMnIGFzICo7XG5cbjpob3N0IHtcbiAgZGlzcGxheTogYmxvY2s7XG59XG5cbi5jb250YWN0IHtcbiAgcGFkZGluZy10b3A6IDk2cHg7XG4gIHBhZGRpbmctYm90dG9tOiA5NnB4O1xuXG4gIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgcGFkZGluZy10b3A6IDE2MHB4O1xuICAgIHBhZGRpbmctYm90dG9tOiAxNjBweDtcbiAgfVxuXG4gICZfX2dyaWQge1xuICAgIGRpc3BsYXk6IGdyaWQ7XG4gICAgYWxpZ24taXRlbXM6IHN0YXJ0O1xuICAgIGdhcDogNDhweDtcblxuICAgIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDlmciAxMWZyO1xuICAgICAgZ2FwOiA4MHB4O1xuICAgIH1cbiAgfVxuXG4gICZfX2xlZnQge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBnYXA6IDMycHg7XG4gIH1cblxuICAmX19pbnRybyB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGdhcDogMjRweDtcbiAgfVxuXG4gICZfX3RleHQge1xuICAgIGxpbmUtaGVpZ2h0OiAxLjYyNTtcbiAgICBjb2xvcjogdmFyKC0tbXV0ZWQtZm9yZWdyb3VuZCk7XG4gIH1cblxuICAmX19kZXRhaWxzIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgZ2FwOiAxNHB4O1xuICB9XG5cbiAgJl9fZGV0YWlsIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgZ2FwOiAycHg7XG5cbiAgICBkdCB7XG4gICAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1tb25vKTtcbiAgICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgICAgIGxpbmUtaGVpZ2h0OiAxNnB4O1xuICAgICAgbGV0dGVyLXNwYWNpbmc6IDAuMWVtO1xuICAgICAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgICB9XG5cbiAgICBkZCB7XG4gICAgICBmb250LXNpemU6IDE2cHg7XG4gICAgICBsaW5lLWhlaWdodDogMS42MjU7XG4gICAgICBjb2xvcjogdmFyKC0tZm9yZWdyb3VuZCk7XG4gICAgICBvdmVyZmxvdy13cmFwOiBhbnl3aGVyZTtcbiAgICB9XG5cbiAgICBhIHtcbiAgICAgIHRyYW5zaXRpb246IGNvbG9yIDAuMnMgdmFyKC0tZWFzZS1kZWZhdWx0KTtcblxuICAgICAgQGluY2x1ZGUgaG92ZXIge1xuICAgICAgICBjb2xvcjogdmFyKC0tdGVycmFjb3R0YS10ZXh0KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAmX19zZXAge1xuICAgIG1hcmdpbjogMCA4cHg7XG4gICAgY29sb3I6IHJnYmEoMTY4LCAxNTksIDE0NCwgMC41KTtcbiAgfVxuXG4gICZfX3N0YWdlIHtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIH1cblxuICAmX19kb25lIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgaW5zZXQ6IDA7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgZ2FwOiAxNnB4O1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICBvcGFjaXR5OiAwO1xuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICB9XG5cbiAgJl9fZG9uZS1pY29uIHtcbiAgICBjb2xvcjogdmFyKC0tdGVycmFjb3R0YSk7XG4gICAgLS1pY29uLXNpemU6IDM2cHg7XG4gIH1cblxuICAmX19kb25lLXRpdGxlIHtcbiAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1kaXNwbGF5KTtcbiAgICBmb250LXNpemU6IDI0cHg7XG4gICAgbGluZS1oZWlnaHQ6IDMycHg7XG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgICBjb2xvcjogdmFyKC0tZm9yZWdyb3VuZCk7XG4gIH1cblxuICAmX19kb25lLXRleHQge1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgfVxuXG4gICZfX2RvbmUtbm90ZSB7XG4gICAgZm9udC1zaXplOiAxNHB4O1xuICAgIGxpbmUtaGVpZ2h0OiAyMHB4O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcblxuICAgIGEge1xuICAgICAgY29sb3I6IHZhcigtLXRlcnJhY290dGEtdGV4dCk7XG4gICAgICBvdmVyZmxvdy13cmFwOiBhbnl3aGVyZTtcbiAgICB9XG4gIH1cblxuICAmX19mb3JtIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgZ2FwOiAyMHB4O1xuICB9XG5cbiAgJl9fbWFnbmV0aWMge1xuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgfVxuXG4gICZfX3N1Ym1pdCB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgcGFkZGluZzogMTRweCAyNHB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDk5OTlweDtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS10ZXJyYWNvdHRhLWJ1dHRvbik7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtYm9keSk7XG4gICAgZm9udC1zaXplOiAxNHB4O1xuICAgIGxpbmUtaGVpZ2h0OiAyMHB4O1xuICAgIGZvbnQtd2VpZ2h0OiA1MDA7XG4gICAgY29sb3I6IHZhcigtLWZvcmVncm91bmQpO1xuICAgIHRyYW5zaXRpb246IGNvbG9yLCBiYWNrZ3JvdW5kLWNvbG9yLCBib3JkZXItY29sb3I7XG4gICAgdHJhbnNpdGlvbi1kdXJhdGlvbjogMC4ycztcbiAgICB0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1kZWZhdWx0KTtcblxuICAgIEBpbmNsdWRlIGhvdmVyIHtcbiAgICAgIGJhY2tncm91bmQ6IHZhcigtLXRlcnJhY290dGEtYnV0dG9uLWhvdmVyKTtcbiAgICB9XG5cbiAgICAmOmRpc2FibGVkIHtcbiAgICAgIG9wYWNpdHk6IDAuNjtcbiAgICAgIGN1cnNvcjogbm90LWFsbG93ZWQ7XG4gICAgfVxuXG4gICAgJjpmb2N1cy12aXNpYmxlIHtcbiAgICAgIG91dGxpbmU6IG5vbmU7XG4gICAgICBib3gtc2hhZG93OiAwIDAgMCAycHggI2ZmZiwgMCAwIDAgNHB4IHZhcigtLXRlcnJhY290dGEpO1xuICAgIH1cbiAgfVxuXG4gICZfX3NlbmRpbmcge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICBnYXA6IDhweDtcblxuICAgIHN2ZyB7XG4gICAgICBhbmltYXRpb246IHNwaW4gMXMgbGluZWFyIGluZmluaXRlO1xuICAgIH1cbiAgfVxufVxuXG4uZmllbGQge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBnYXA6IDZweDtcblxuICBsYWJlbCB7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtbW9ubyk7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxNnB4O1xuICAgIGxldHRlci1zcGFjaW5nOiAwLjFlbTtcbiAgICB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlO1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgfVxuXG4gIGlucHV0LFxuICB0ZXh0YXJlYSB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgcGFkZGluZzogMTJweCAxNnB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XG4gICAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzLXhsKTtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1jYXJkKTtcbiAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1ib2R5KTtcbiAgICBmb250LXNpemU6IDE0cHg7XG4gICAgbGluZS1oZWlnaHQ6IDIwcHg7XG4gICAgY29sb3I6IHZhcigtLWZvcmVncm91bmQpO1xuICAgIHRyYW5zaXRpb24tcHJvcGVydHk6IGNvbG9yLCBiYWNrZ3JvdW5kLWNvbG9yLCBib3JkZXItY29sb3IsIG91dGxpbmUtY29sb3IsIHRleHQtZGVjb3JhdGlvbi1jb2xvciwgZmlsbCwgc3Ryb2tlO1xuICAgIHRyYW5zaXRpb24tZHVyYXRpb246IDAuMnM7XG4gICAgdHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb246IHZhcigtLWVhc2UtZGVmYXVsdCk7XG5cbiAgICAmOjpwbGFjZWhvbGRlciB7XG4gICAgICBjb2xvcjogdmFyKC0tbXV0ZWQtZm9yZWdyb3VuZCk7XG4gICAgfVxuXG4gICAgJjpmb2N1cyB7XG4gICAgICBvdXRsaW5lOiBub25lO1xuICAgICAgYm9yZGVyLWNvbG9yOiB2YXIoLS10ZXJyYWNvdHRhKTtcbiAgICAgIGJveC1zaGFkb3c6IDAgMCAwIDFweCByZ2JhKDIwMCwgOTYsIDQyLCAwLjQpO1xuICAgIH1cblxuICAgICY6ZGlzYWJsZWQge1xuICAgICAgb3BhY2l0eTogMC41O1xuICAgICAgY3Vyc29yOiBub3QtYWxsb3dlZDtcbiAgICB9XG4gIH1cblxuICB0ZXh0YXJlYSB7XG4gICAgcmVzaXplOiBub25lO1xuICB9XG5cbiAgJl9fZXJyb3Ige1xuICAgIGZvbnQtZmFtaWx5OiB2YXIoLS1mb250LW1vbm8pO1xuICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgICBsaW5lLWhlaWdodDogMTZweDtcbiAgICBjb2xvcjogdmFyKC0tZGFuZ2VyKTtcbiAgfVxufVxuIiwiQHVzZSAnc2FzczptYXAnO1xuXG4vLyBTYW1lIGJyZWFrcG9pbnRzIGFzIHRoZSByZWZlcmVuY2UgKFRhaWx3aW5kIHY0IGRlZmF1bHRzLCBtaW4td2lkdGggb25seSkuXG4kYnJlYWtwb2ludHM6IChcbiAgc206IDQwcmVtLFxuICBtZDogNDhyZW0sXG4gIGxnOiA2NHJlbSxcbiAgeGw6IDgwcmVtLFxuKTtcblxuQG1peGluIHVwKCRicCkge1xuICBAbWVkaWEgKG1pbi13aWR0aDogbWFwLmdldCgkYnJlYWtwb2ludHMsICRicCkpIHtcbiAgICBAY29udGVudDtcbiAgfVxufVxuXG4vLyBFdmVyeSBob3ZlciBzdHlsZSBsaXZlcyBiZWhpbmQgKGhvdmVyOiBob3Zlcikgc28gdGFwcyBuZXZlciBsZWF2ZSBzdGlja3kgc3RhdGVzLlxuQG1peGluIGNhbi1ob3ZlciB7XG4gIEBtZWRpYSAoaG92ZXI6IGhvdmVyKSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuQG1peGluIGhvdmVyIHtcbiAgQGluY2x1ZGUgY2FuLWhvdmVyIHtcbiAgICAmOmhvdmVyIHtcbiAgICAgIEBjb250ZW50O1xuICAgIH1cbiAgfVxufVxuXG5AbWl4aW4gbGluZS1jbGFtcCgkbGluZXMpIHtcbiAgZGlzcGxheTogLXdlYmtpdC1ib3g7XG4gIC13ZWJraXQtYm94LW9yaWVudDogdmVydGljYWw7XG4gIC13ZWJraXQtbGluZS1jbGFtcDogJGxpbmVzO1xuICBvdmVyZmxvdzogaGlkZGVuO1xufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ },

/***/ 9579
/*!*************************************************************!*\
  !*** ./src/app/sections/experience/experience.component.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ExperienceComponent: () => (/* binding */ ExperienceComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../core/gsap */ 653);
/* harmony import */ var _core_media_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/media.service */ 6657);
/* harmony import */ var _core_section_observer_directive__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../core/section-observer.directive */ 6517);
/* harmony import */ var _data_portfolio_data__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../data/portfolio.data */ 3705);
/* harmony import */ var _shared_color__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../shared/color */ 1189);
/* harmony import */ var _shared_section_heading_section_heading_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../shared/section-heading/section-heading.component */ 7604);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 6124);








const _c0 = ["timeline"];
const _c1 = ["line"];
const _c2 = ["row"];
const _c3 = ["panel"];
const _c4 = ["num"];
const _c5 = ["dot"];
function ExperienceComponent_For_8_For_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const tag_r4 = ctx.$implicit;
    const job_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", job_r5.accent)("background", ctx_r2.alpha(job_r5.accent, 0.08))("border-color", ctx_r2.alpha(job_r5.accent, 0.22));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](tag_r4);
  }
}
function ExperienceComponent_For_8_For_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "li")(1, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const highlight_r6 = ctx.$implicit;
    const ɵ$index_58_r7 = ctx.$index;
    const job_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", job_r5.accent);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("", ctx_r2.index(ɵ$index_58_r7), " \u00B7");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("", highlight_r6, " ");
  }
}
function ExperienceComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 10, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "div", 11, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function ExperienceComponent_For_8_Template_button_click_4_listener() {
      const ɵ$index_11_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1).$index;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.toggle(ɵ$index_11_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "span", 13, 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 14)(9, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "p", 16)(12, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](15, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](17, "div", 18)(18, "span", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](20, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](22, "div", 21, 5)(24, "div", 22)(25, "p", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](27, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrepeaterCreate"](28, ExperienceComponent_For_8_For_29_Template, 2, 7, "span", 25, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](30, "ul", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrepeaterCreate"](31, ExperienceComponent_For_8_For_32_Template, 4, 4, "li", null, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](33, "a", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](34);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const job_r5 = ctx.$implicit;
    const ɵ$index_11_r2 = ctx.$index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("background-color", ctx_r2.alpha(job_r5.accent, 0.3));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-expanded", ctx_r2.openIndex() === ɵ$index_11_r2)("aria-controls", "experience-panel-" + ɵ$index_11_r2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", ctx_r2.alpha(job_r5.accent, 0.18));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r2.index(ɵ$index_11_r2));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](job_r5.role);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", job_r5.accent);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](job_r5.company);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" \u00B7 ", job_r5.location);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](job_r5.period);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](job_r5.period);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", ctx_r2.openIndex() === ɵ$index_11_r2 ? job_r5.accent : "rgba(255,255,255,0.48)");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r2.openIndex() === ɵ$index_11_r2 ? "\u2191 collapse" : "\u2193 expand", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("id", "experience-panel-" + ɵ$index_11_r2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("inert", ctx_r2.openIndex() === ɵ$index_11_r2 ? null : "");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("border-top-color", ctx_r2.alpha(job_r5.accent, 0.12));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](job_r5.summary);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrepeater"](job_r5.tags);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrepeater"](job_r5.highlights);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", job_r5.accent);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("href", job_r5.companyUrl, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r2.host(job_r5.companyUrl), " \u2197 ");
  }
}
class ExperienceComponent {
  constructor(zone, cdr, media) {
    this.zone = zone;
    this.cdr = cdr;
    this.media = media;
    this.jobs = _data_portfolio_data__WEBPACK_IMPORTED_MODULE_5__.EXPERIENCE;
    this.headingLines = ["Where I've", 'Shipped.'];
    this.alpha = _shared_color__WEBPACK_IMPORTED_MODULE_6__.alpha;
    /** The row shown as open (aria-expanded, hint); lags behind while another row collapses. */
    this.openIndex = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(null, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "openIndex"
    }] : /* istanbul ignore next */[]));
    this.timeline = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('timeline', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "timeline"
    }] : /* istanbul ignore next */[]));
    this.line = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('line', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "line"
    }] : /* istanbul ignore next */[]));
    this.rows = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChildren)('row', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "rows"
    }] : /* istanbul ignore next */[]));
    this.panels = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChildren)('panel', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "panels"
    }] : /* istanbul ignore next */[]));
    this.nums = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChildren)('num', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "nums"
    }] : /* istanbul ignore next */[]));
    this.dots = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChildren)('dot', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "dots"
    }] : /* istanbul ignore next */[]));
    this.autoOpened = false;
  }
  get reducedMotion() {
    return this.media.reducedMotion.matches;
  }
  index(i) {
    return String(i + 1).padStart(2, '0');
  }
  host(url) {
    return new URL(url).hostname.replace(/^www\./, '');
  }
  ngAfterViewInit() {
    const rows = this.rows().map(ref => ref.nativeElement);
    if (this.reducedMotion) {
      _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.set(rows, {
        opacity: 1,
        x: 0
      });
      return;
    }
    this.zone.runOutsideAngular(() => {
      this.ctx = _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.context(() => {
        const trigger = this.timeline().nativeElement;
        _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.fromTo(this.line().nativeElement, {
          scaleY: 0
        }, {
          scaleY: 1,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger,
            start: 'top 75%',
            once: true
          }
        });
        _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.fromTo(rows, {
          opacity: 0,
          x: -40
        }, {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger,
            start: 'top 80%',
            once: true
          }
        });
      });
    });
  }
  /** The first time the section comes into view, the most recent role opens by itself. */
  autoOpen() {
    if (this.autoOpened) return;
    this.autoOpened = true;
    if (this.openIndex() === null) {
      this.openIndex.set(0);
      this.open(0);
    }
  }
  /** One row open at a time: the open row collapses fully before the next one expands. */
  toggle(i) {
    const current = this.openIndex();
    if (current === i) {
      this.openIndex.set(null);
      this.close(i);
    } else if (current === null) {
      this.openIndex.set(i);
      this.open(i);
    } else {
      this.close(current, () => this.zone.run(() => {
        this.openIndex.set(i);
        this.cdr.markForCheck();
        this.open(i);
      }));
    }
  }
  open(i) {
    const panel = this.panels()[i].nativeElement;
    const accent = this.jobs[i].accent;
    if (this.reducedMotion) {
      panel.style.height = 'auto';
      _core_gsap__WEBPACK_IMPORTED_MODULE_2__.ScrollTrigger.refresh();
      return;
    }
    this.zone.runOutsideAngular(() => {
      _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.to(panel, {
        height: panel.scrollHeight,
        duration: 0.5,
        ease: 'power3.out',
        overwrite: true,
        // Content below moved: re-measure scroll triggers so later reveals stay in sync.
        onComplete: () => _core_gsap__WEBPACK_IMPORTED_MODULE_2__.ScrollTrigger.refresh()
      });
      _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.to(this.nums()[i].nativeElement, {
        color: accent,
        duration: 0.3
      });
      _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.to(this.dots()[i].nativeElement, {
        backgroundColor: accent,
        scale: 1.6,
        duration: 0.3
      });
    });
  }
  close(i, done) {
    const panel = this.panels()[i].nativeElement;
    const job = this.jobs[i];
    if (this.reducedMotion) {
      panel.style.height = '0px';
      done?.();
      _core_gsap__WEBPACK_IMPORTED_MODULE_2__.ScrollTrigger.refresh();
      return;
    }
    this.zone.runOutsideAngular(() => {
      _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.to(panel, {
        height: 0,
        duration: 0.35,
        ease: 'power3.in',
        overwrite: true,
        onComplete: () => {
          done?.();
          _core_gsap__WEBPACK_IMPORTED_MODULE_2__.ScrollTrigger.refresh();
        }
      });
      _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.to(this.nums()[i].nativeElement, {
        color: (0,_shared_color__WEBPACK_IMPORTED_MODULE_6__.alpha)(job.accent, 0.18),
        duration: 0.3
      });
      _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.to(this.dots()[i].nativeElement, {
        backgroundColor: (0,_shared_color__WEBPACK_IMPORTED_MODULE_6__.alpha)(job.accent, 0.3),
        scale: 1,
        duration: 0.3
      });
    });
  }
  ngOnDestroy() {
    this.ctx?.revert();
  }
  static {
    this.ɵfac = function ExperienceComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || ExperienceComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_core_media_service__WEBPACK_IMPORTED_MODULE_3__.MediaService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
      type: ExperienceComponent,
      selectors: [["app-experience"]],
      viewQuery: function ExperienceComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuerySignal"](ctx.timeline, _c0, 5)(ctx.line, _c1, 5)(ctx.rows, _c2, 5)(ctx.panels, _c3, 5)(ctx.nums, _c4, 5)(ctx.dots, _c5, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryAdvance"](6);
        }
      },
      decls: 9,
      vars: 2,
      consts: [["timeline", ""], ["line", ""], ["row", ""], ["dot", ""], ["num", ""], ["panel", ""], ["id", "experience", "aria-label", "Experience \u2014 The Journey", "appSection", "experience", 1, "container-site", "section-pad", "experience", 3, "sectionEnter", "sectionThreshold"], ["kicker", "03 \u00B7 The Journey", 3, "lines"], [1, "timeline"], [1, "timeline__line"], [1, "row"], [1, "row__dot"], ["type", "button", 1, "row__btn", 3, "click"], ["aria-hidden", "true", 1, "row__num"], [1, "row__main"], [1, "row__role"], [1, "row__meta"], [1, "row__date-mobile"], [1, "row__side"], [1, "row__date"], [1, "row__hint"], [1, "row__panel", 3, "id"], [1, "row__inner"], [1, "row__desc"], [1, "row__tags"], [1, "tag", 3, "color", "background", "border-color"], [1, "row__list"], ["target", "_blank", "rel", "noopener noreferrer", 1, "row__site", 3, "href"], [1, "tag"], [1, "row__idx"]],
      template: function ExperienceComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "section", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("sectionEnter", function ExperienceComponent_Template_section_sectionEnter_0_listener() {
            return ctx.autoOpen();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "app-section-heading", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "div", 8, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](4, "div", 9, 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrepeaterCreate"](7, ExperienceComponent_For_8_Template, 35, 26, "div", 10, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrepeaterTrackByIdentity"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("sectionThreshold", 0.2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("lines", ctx.headingLines);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrepeater"](ctx.jobs);
        }
      },
      dependencies: [_shared_section_heading_section_heading_component__WEBPACK_IMPORTED_MODULE_7__.SectionHeadingComponent, _core_section_observer_directive__WEBPACK_IMPORTED_MODULE_4__.SectionObserverDirective],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n.timeline[_ngcontent-%COMP%] {\n  position: relative;\n  margin-top: 64px;\n}\n@media (min-width: 48rem) {\n  .timeline[_ngcontent-%COMP%] {\n    margin-top: 80px;\n  }\n}\n.timeline__line[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  left: 0;\n  width: 1px;\n  transform-origin: top;\n  pointer-events: none;\n  background: linear-gradient(to bottom, rgba(200, 96, 42, 0.55) 0%, rgba(200, 96, 42, 0.15) 65%, transparent 100%);\n}\n\n.row[_ngcontent-%COMP%] {\n  position: relative;\n  border-bottom: 1px solid rgba(58, 69, 85, 0.3);\n}\n.row[_ngcontent-%COMP%]:last-child {\n  border-bottom: 0;\n}\n.row__dot[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: -3px;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  translate: 0 -50%;\n  pointer-events: none;\n}\n.row__btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 24px;\n  width: 100%;\n  padding: 32px 8px 32px 32px;\n  border-radius: 4.8px;\n  text-align: left;\n  cursor: pointer;\n  transition: color, background-color, border-color, outline-color;\n  transition-duration: 0.2s;\n  transition-timing-function: var(--%NS%ease-default);\n}\n@media (min-width: 48rem) {\n  .row__btn[_ngcontent-%COMP%] {\n    gap: 40px;\n  }\n}\n@media (hover: hover) {\n  .row__btn[_ngcontent-%COMP%]:hover {\n    background: rgba(255, 255, 255, 0.02);\n  }\n}\n.row__num[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 80px;\n  font-family: var(--%NS%font-mono);\n  font-size: 72px;\n  line-height: 1;\n  font-weight: 900;\n  -webkit-user-select: none;\n          user-select: none;\n}\n@media (min-width: 48rem) {\n  .row__num[_ngcontent-%COMP%] {\n    width: 96px;\n    font-size: 88px;\n  }\n}\n.row__main[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  padding-top: 8px;\n}\n@media (min-width: 48rem) {\n  .row__main[_ngcontent-%COMP%] {\n    padding-top: 12px;\n  }\n}\n.row__role[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 24px;\n  line-height: 1.25;\n  font-weight: 600;\n  color: var(--%NS%foreground);\n  transition: color 0.15s var(--%NS%ease-default);\n}\n@media (min-width: 48rem) {\n  .row__role[_ngcontent-%COMP%] {\n    font-size: 1.85rem;\n  }\n}\n.row__meta[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  font-family: var(--%NS%font-mono);\n  font-size: 14px;\n  line-height: 20px;\n  letter-spacing: 0.025em;\n  color: var(--%NS%muted-foreground);\n}\n.row__date-mobile[_ngcontent-%COMP%] {\n  margin-top: 6px;\n  font-family: var(--%NS%font-mono);\n  font-size: 10px;\n  line-height: 16px;\n  letter-spacing: 0.025em;\n  font-variant-numeric: tabular-nums;\n  color: rgba(168, 159, 144, 0.55);\n}\n@media (min-width: 48rem) {\n  .row__date-mobile[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.row__side[_ngcontent-%COMP%] {\n  display: none;\n}\n@media (min-width: 48rem) {\n  .row__side[_ngcontent-%COMP%] {\n    display: flex;\n    flex-shrink: 0;\n    flex-direction: column;\n    align-items: flex-end;\n    gap: 8px;\n    padding-top: 12px;\n  }\n}\n.row__date[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 12px;\n  line-height: 16px;\n  letter-spacing: 0.025em;\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n  color: rgba(168, 159, 144, 0.5);\n}\n.row__hint[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 0.6rem;\n  line-height: 1.6;\n  letter-spacing: 0.18em;\n  text-transform: uppercase;\n  transition: color 0.3s var(--%NS%ease-default);\n}\n.row__panel[_ngcontent-%COMP%] {\n  height: 0;\n  overflow: hidden;\n}\n.row__inner[_ngcontent-%COMP%] {\n  padding: 4px 16px 40px 32px;\n  border-top: 1px solid transparent;\n}\n.row__desc[_ngcontent-%COMP%] {\n  max-width: 672px;\n  margin: 20px 0;\n  font-size: 16px;\n  line-height: 1.625;\n  color: var(--%NS%muted-foreground);\n}\n@media (min-width: 48rem) {\n  .row__desc[_ngcontent-%COMP%] {\n    font-size: 18px;\n  }\n}\n.row__tags[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 24px;\n}\n.row__list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.row__list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  font-size: 14px;\n  line-height: 20px;\n  color: var(--%NS%muted-foreground);\n}\n.row__idx[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  margin-top: 2px;\n  font-family: var(--%NS%font-mono);\n  font-size: 12px;\n  line-height: 16px;\n  font-variant-numeric: tabular-nums;\n}\n.row__site[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-top: 24px;\n  font-family: var(--%NS%font-mono);\n  font-size: 0.6rem;\n  line-height: 1.6;\n  letter-spacing: 0.18em;\n  text-transform: uppercase;\n  opacity: 0.85;\n  transition: opacity 0.2s var(--%NS%ease-default);\n}\n@media (hover: hover) {\n  .row__site[_ngcontent-%COMP%]:hover {\n    opacity: 1;\n  }\n}\n\n.tag[_ngcontent-%COMP%] {\n  padding: 4px 10px;\n  border: 1px solid;\n  border-radius: 9999px;\n  font-family: var(--%NS%font-mono);\n  font-size: 0.6rem;\n  line-height: 1.6;\n  font-weight: 600;\n  letter-spacing: 0.15em;\n  text-transform: uppercase;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2VjdGlvbnMvZXhwZXJpZW5jZS9leHBlcmllbmNlLmNvbXBvbmVudC5zY3NzIiwid2VicGFjazovLy4vc3JjL3N0eWxlcy9fbWl4aW5zLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBRUE7RUFDRSxjQUFBO0FBREY7O0FBSUE7RUFDRSxrQkFBQTtFQUNBLGdCQUFBO0FBREY7QUNJRTtFRExGO0lBS0ksZ0JBQUE7RUFBRjtBQUNGO0FBRUU7RUFDRSxrQkFBQTtFQUNBLE1BQUE7RUFDQSxTQUFBO0VBQ0EsT0FBQTtFQUNBLFVBQUE7RUFDQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsaUhBQUE7QUFBSjs7QUFJQTtFQUNFLGtCQUFBO0VBQ0EsOENBQUE7QUFERjtBQUdFO0VBQ0UsZ0JBQUE7QUFESjtBQUtFO0VBQ0Usa0JBQUE7RUFDQSxRQUFBO0VBQ0EsVUFBQTtFQUNBLFVBQUE7RUFDQSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtFQUNBLG9CQUFBO0FBSEo7QUFNRTtFQUNFLGFBQUE7RUFDQSx1QkFBQTtFQUNBLFNBQUE7RUFDQSxXQUFBO0VBQ0EsMkJBQUE7RUFDQSxvQkFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLGdFQUFBO0VBQ0EseUJBQUE7RUFDQSwrQ0FBQTtBQUpKO0FDMUNFO0VEbUNBO0lBY0ksU0FBQTtFQUhKO0FBQ0Y7QUN4Q0U7RUFPRTtJRHVDRSxxQ0FBQTtFQUZKO0FBQ0Y7QUFLRTtFQUNFLGNBQUE7RUFDQSxXQUFBO0VBQ0EsNkJBQUE7RUFDQSxlQUFBO0VBQ0EsY0FBQTtFQUNBLGdCQUFBO0VBQ0EseUJBQUE7VUFBQSxpQkFBQTtBQUhKO0FDN0RFO0VEeURBO0lBVUksV0FBQTtJQUNBLGVBQUE7RUFGSjtBQUNGO0FBS0U7RUFDRSxPQUFBO0VBQ0EsWUFBQTtFQUNBLGdCQUFBO0FBSEo7QUN4RUU7RUR3RUE7SUFNSSxpQkFBQTtFQUZKO0FBQ0Y7QUFLRTtFQUNFLGdDQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSx3QkFBQTtFQUNBLDJDQUFBO0FBSEo7QUNyRkU7RURrRkE7SUFTSSxrQkFBQTtFQUZKO0FBQ0Y7QUFLRTtFQUNFLGVBQUE7RUFDQSw2QkFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLHVCQUFBO0VBQ0EsOEJBQUE7QUFISjtBQU1FO0VBQ0UsZUFBQTtFQUNBLDZCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0EsdUJBQUE7RUFDQSxrQ0FBQTtFQUNBLGdDQUFBO0FBSko7QUMzR0U7RUR3R0E7SUFVSSxhQUFBO0VBSEo7QUFDRjtBQU1FO0VBQ0UsYUFBQTtBQUpKO0FDbkhFO0VEc0hBO0lBSUksYUFBQTtJQUNBLGNBQUE7SUFDQSxzQkFBQTtJQUNBLHFCQUFBO0lBQ0EsUUFBQTtJQUNBLGlCQUFBO0VBSEo7QUFDRjtBQU1FO0VBQ0UsNkJBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSx1QkFBQTtFQUNBLG1CQUFBO0VBQ0Esa0NBQUE7RUFDQSwrQkFBQTtBQUpKO0FBT0U7RUFDRSw2QkFBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxzQkFBQTtFQUNBLHlCQUFBO0VBQ0EsMENBQUE7QUFMSjtBQVFFO0VBQ0UsU0FBQTtFQUNBLGdCQUFBO0FBTko7QUFTRTtFQUNFLDJCQUFBO0VBQ0EsaUNBQUE7QUFQSjtBQVVFO0VBQ0UsZ0JBQUE7RUFDQSxjQUFBO0VBQ0EsZUFBQTtFQUNBLGtCQUFBO0VBQ0EsOEJBQUE7QUFSSjtBQzdKRTtFRGdLQTtJQVFJLGVBQUE7RUFQSjtBQUNGO0FBVUU7RUFDRSxhQUFBO0VBQ0EsZUFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtFQUNBLG1CQUFBO0FBUko7QUFXRTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLFNBQUE7QUFUSjtBQVdJO0VBQ0UsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsU0FBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLDhCQUFBO0FBVE47QUFhRTtFQUNFLGNBQUE7RUFDQSxlQUFBO0VBQ0EsNkJBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQ0FBQTtBQVhKO0FBY0U7RUFDRSxxQkFBQTtFQUNBLGdCQUFBO0VBQ0EsNkJBQUE7RUFDQSxpQkFBQTtFQUNBLGdCQUFBO0VBQ0Esc0JBQUE7RUFDQSx5QkFBQTtFQUNBLGFBQUE7RUFDQSw0Q0FBQTtBQVpKO0FDbE1FO0VBT0U7SUQwTUUsVUFBQTtFQVhKO0FBQ0Y7O0FBZUE7RUFDRSxpQkFBQTtFQUNBLGlCQUFBO0VBQ0EscUJBQUE7RUFDQSw2QkFBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxnQkFBQTtFQUNBLHNCQUFBO0VBQ0EseUJBQUE7QUFaRiIsInNvdXJjZXNDb250ZW50IjpbIkB1c2UgJ21peGlucycgYXMgKjtcblxuOmhvc3Qge1xuICBkaXNwbGF5OiBibG9jaztcbn1cblxuLnRpbWVsaW5lIHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBtYXJnaW4tdG9wOiA2NHB4O1xuXG4gIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgbWFyZ2luLXRvcDogODBweDtcbiAgfVxuXG4gICZfX2xpbmUge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICB0b3A6IDA7XG4gICAgYm90dG9tOiAwO1xuICAgIGxlZnQ6IDA7XG4gICAgd2lkdGg6IDFweDtcbiAgICB0cmFuc2Zvcm0tb3JpZ2luOiB0b3A7XG4gICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KHRvIGJvdHRvbSwgcmdiYSgyMDAsIDk2LCA0MiwgMC41NSkgMCUsIHJnYmEoMjAwLCA5NiwgNDIsIDAuMTUpIDY1JSwgdHJhbnNwYXJlbnQgMTAwJSk7XG4gIH1cbn1cblxuLnJvdyB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHJnYmEoNTgsIDY5LCA4NSwgMC4zKTtcblxuICAmOmxhc3QtY2hpbGQge1xuICAgIGJvcmRlci1ib3R0b206IDA7XG4gIH1cblxuICAvLyBDZW50cmVkIG9uIHRoZSB3aG9sZSByb3csIHNvIGl0IGdsaWRlcyBkb3duIGFzIHRoZSBwYW5lbCBvcGVucy5cbiAgJl9fZG90IHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiA1MCU7XG4gICAgbGVmdDogLTNweDtcbiAgICB3aWR0aDogNnB4O1xuICAgIGhlaWdodDogNnB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgICB0cmFuc2xhdGU6IDAgLTUwJTtcbiAgICBwb2ludGVyLWV2ZW50czogbm9uZTtcbiAgfVxuXG4gICZfX2J0biB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcbiAgICBnYXA6IDI0cHg7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgcGFkZGluZzogMzJweCA4cHggMzJweCAzMnB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDQuOHB4O1xuICAgIHRleHQtYWxpZ246IGxlZnQ7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIHRyYW5zaXRpb246IGNvbG9yLCBiYWNrZ3JvdW5kLWNvbG9yLCBib3JkZXItY29sb3IsIG91dGxpbmUtY29sb3I7XG4gICAgdHJhbnNpdGlvbi1kdXJhdGlvbjogMC4ycztcbiAgICB0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1kZWZhdWx0KTtcblxuICAgIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgICBnYXA6IDQwcHg7XG4gICAgfVxuXG4gICAgQGluY2x1ZGUgaG92ZXIge1xuICAgICAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjAyKTtcbiAgICB9XG4gIH1cblxuICAmX19udW0ge1xuICAgIGZsZXgtc2hyaW5rOiAwO1xuICAgIHdpZHRoOiA4MHB4O1xuICAgIGZvbnQtZmFtaWx5OiB2YXIoLS1mb250LW1vbm8pO1xuICAgIGZvbnQtc2l6ZTogNzJweDtcbiAgICBsaW5lLWhlaWdodDogMTtcbiAgICBmb250LXdlaWdodDogOTAwO1xuICAgIHVzZXItc2VsZWN0OiBub25lO1xuXG4gICAgQGluY2x1ZGUgdXAobWQpIHtcbiAgICAgIHdpZHRoOiA5NnB4O1xuICAgICAgZm9udC1zaXplOiA4OHB4O1xuICAgIH1cbiAgfVxuXG4gICZfX21haW4ge1xuICAgIGZsZXg6IDE7XG4gICAgbWluLXdpZHRoOiAwO1xuICAgIHBhZGRpbmctdG9wOiA4cHg7XG5cbiAgICBAaW5jbHVkZSB1cChtZCkge1xuICAgICAgcGFkZGluZy10b3A6IDEycHg7XG4gICAgfVxuICB9XG5cbiAgJl9fcm9sZSB7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtZGlzcGxheSk7XG4gICAgZm9udC1zaXplOiAyNHB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxLjI1O1xuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgY29sb3I6IHZhcigtLWZvcmVncm91bmQpO1xuICAgIHRyYW5zaXRpb246IGNvbG9yIDAuMTVzIHZhcigtLWVhc2UtZGVmYXVsdCk7XG5cbiAgICBAaW5jbHVkZSB1cChtZCkge1xuICAgICAgZm9udC1zaXplOiAxLjg1cmVtO1xuICAgIH1cbiAgfVxuXG4gICZfX21ldGEge1xuICAgIG1hcmdpbi10b3A6IDhweDtcbiAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1tb25vKTtcbiAgICBmb250LXNpemU6IDE0cHg7XG4gICAgbGluZS1oZWlnaHQ6IDIwcHg7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuMDI1ZW07XG4gICAgY29sb3I6IHZhcigtLW11dGVkLWZvcmVncm91bmQpO1xuICB9XG5cbiAgJl9fZGF0ZS1tb2JpbGUge1xuICAgIG1hcmdpbi10b3A6IDZweDtcbiAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1tb25vKTtcbiAgICBmb250LXNpemU6IDEwcHg7XG4gICAgbGluZS1oZWlnaHQ6IDE2cHg7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuMDI1ZW07XG4gICAgZm9udC12YXJpYW50LW51bWVyaWM6IHRhYnVsYXItbnVtcztcbiAgICBjb2xvcjogcmdiYSgxNjgsIDE1OSwgMTQ0LCAwLjU1KTtcblxuICAgIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgICBkaXNwbGF5OiBub25lO1xuICAgIH1cbiAgfVxuXG4gICZfX3NpZGUge1xuICAgIGRpc3BsYXk6IG5vbmU7XG5cbiAgICBAaW5jbHVkZSB1cChtZCkge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXgtc2hyaW5rOiAwO1xuICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgIGFsaWduLWl0ZW1zOiBmbGV4LWVuZDtcbiAgICAgIGdhcDogOHB4O1xuICAgICAgcGFkZGluZy10b3A6IDEycHg7XG4gICAgfVxuICB9XG5cbiAgJl9fZGF0ZSB7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtbW9ubyk7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxNnB4O1xuICAgIGxldHRlci1zcGFjaW5nOiAwLjAyNWVtO1xuICAgIHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gICAgZm9udC12YXJpYW50LW51bWVyaWM6IHRhYnVsYXItbnVtcztcbiAgICBjb2xvcjogcmdiYSgxNjgsIDE1OSwgMTQ0LCAwLjUpO1xuICB9XG5cbiAgJl9faGludCB7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtbW9ubyk7XG4gICAgZm9udC1zaXplOiAwLjZyZW07XG4gICAgbGluZS1oZWlnaHQ6IDEuNjtcbiAgICBsZXR0ZXItc3BhY2luZzogMC4xOGVtO1xuICAgIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gICAgdHJhbnNpdGlvbjogY29sb3IgMC4zcyB2YXIoLS1lYXNlLWRlZmF1bHQpO1xuICB9XG5cbiAgJl9fcGFuZWwge1xuICAgIGhlaWdodDogMDtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICB9XG5cbiAgJl9faW5uZXIge1xuICAgIHBhZGRpbmc6IDRweCAxNnB4IDQwcHggMzJweDtcbiAgICBib3JkZXItdG9wOiAxcHggc29saWQgdHJhbnNwYXJlbnQ7XG4gIH1cblxuICAmX19kZXNjIHtcbiAgICBtYXgtd2lkdGg6IDY3MnB4O1xuICAgIG1hcmdpbjogMjBweCAwO1xuICAgIGZvbnQtc2l6ZTogMTZweDtcbiAgICBsaW5lLWhlaWdodDogMS42MjU7XG4gICAgY29sb3I6IHZhcigtLW11dGVkLWZvcmVncm91bmQpO1xuXG4gICAgQGluY2x1ZGUgdXAobWQpIHtcbiAgICAgIGZvbnQtc2l6ZTogMThweDtcbiAgICB9XG4gIH1cblxuICAmX190YWdzIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtd3JhcDogd3JhcDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGdhcDogOHB4O1xuICAgIG1hcmdpbi1ib3R0b206IDI0cHg7XG4gIH1cblxuICAmX19saXN0IHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgZ2FwOiAxMnB4O1xuXG4gICAgbGkge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0O1xuICAgICAgZ2FwOiAxMnB4O1xuICAgICAgZm9udC1zaXplOiAxNHB4O1xuICAgICAgbGluZS1oZWlnaHQ6IDIwcHg7XG4gICAgICBjb2xvcjogdmFyKC0tbXV0ZWQtZm9yZWdyb3VuZCk7XG4gICAgfVxuICB9XG5cbiAgJl9faWR4IHtcbiAgICBmbGV4LXNocmluazogMDtcbiAgICBtYXJnaW4tdG9wOiAycHg7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtbW9ubyk7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxNnB4O1xuICAgIGZvbnQtdmFyaWFudC1udW1lcmljOiB0YWJ1bGFyLW51bXM7XG4gIH1cblxuICAmX19zaXRlIHtcbiAgICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gICAgbWFyZ2luLXRvcDogMjRweDtcbiAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1tb25vKTtcbiAgICBmb250LXNpemU6IDAuNnJlbTtcbiAgICBsaW5lLWhlaWdodDogMS42O1xuICAgIGxldHRlci1zcGFjaW5nOiAwLjE4ZW07XG4gICAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgICBvcGFjaXR5OiAwLjg1O1xuICAgIHRyYW5zaXRpb246IG9wYWNpdHkgMC4ycyB2YXIoLS1lYXNlLWRlZmF1bHQpO1xuXG4gICAgQGluY2x1ZGUgaG92ZXIge1xuICAgICAgb3BhY2l0eTogMTtcbiAgICB9XG4gIH1cbn1cblxuLnRhZyB7XG4gIHBhZGRpbmc6IDRweCAxMHB4O1xuICBib3JkZXI6IDFweCBzb2xpZDtcbiAgYm9yZGVyLXJhZGl1czogOTk5OXB4O1xuICBmb250LWZhbWlseTogdmFyKC0tZm9udC1tb25vKTtcbiAgZm9udC1zaXplOiAwLjZyZW07XG4gIGxpbmUtaGVpZ2h0OiAxLjY7XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG4gIGxldHRlci1zcGFjaW5nOiAwLjE1ZW07XG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG59XG4iLCJAdXNlICdzYXNzOm1hcCc7XG5cbi8vIFNhbWUgYnJlYWtwb2ludHMgYXMgdGhlIHJlZmVyZW5jZSAoVGFpbHdpbmQgdjQgZGVmYXVsdHMsIG1pbi13aWR0aCBvbmx5KS5cbiRicmVha3BvaW50czogKFxuICBzbTogNDByZW0sXG4gIG1kOiA0OHJlbSxcbiAgbGc6IDY0cmVtLFxuICB4bDogODByZW0sXG4pO1xuXG5AbWl4aW4gdXAoJGJwKSB7XG4gIEBtZWRpYSAobWluLXdpZHRoOiBtYXAuZ2V0KCRicmVha3BvaW50cywgJGJwKSkge1xuICAgIEBjb250ZW50O1xuICB9XG59XG5cbi8vIEV2ZXJ5IGhvdmVyIHN0eWxlIGxpdmVzIGJlaGluZCAoaG92ZXI6IGhvdmVyKSBzbyB0YXBzIG5ldmVyIGxlYXZlIHN0aWNreSBzdGF0ZXMuXG5AbWl4aW4gY2FuLWhvdmVyIHtcbiAgQG1lZGlhIChob3ZlcjogaG92ZXIpIHtcbiAgICBAY29udGVudDtcbiAgfVxufVxuXG5AbWl4aW4gaG92ZXIge1xuICBAaW5jbHVkZSBjYW4taG92ZXIge1xuICAgICY6aG92ZXIge1xuICAgICAgQGNvbnRlbnQ7XG4gICAgfVxuICB9XG59XG5cbkBtaXhpbiBsaW5lLWNsYW1wKCRsaW5lcykge1xuICBkaXNwbGF5OiAtd2Via2l0LWJveDtcbiAgLXdlYmtpdC1ib3gtb3JpZW50OiB2ZXJ0aWNhbDtcbiAgLXdlYmtpdC1saW5lLWNsYW1wOiAkbGluZXM7XG4gIG92ZXJmbG93OiBoaWRkZW47XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}

/***/ },

/***/ 7279
/*!*************************************************!*\
  !*** ./src/app/sections/hero/hero.component.ts ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HeroComponent: () => (/* binding */ HeroComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 2510);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 4334);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../core/gsap */ 653);
/* harmony import */ var _core_intro_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../core/intro.service */ 2943);
/* harmony import */ var _core_media_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../core/media.service */ 6657);
/* harmony import */ var _core_section_observer_directive__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../core/section-observer.directive */ 6517);
/* harmony import */ var _data_portfolio_data__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../data/portfolio.data */ 3705);
/* harmony import */ var _data_site_config__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../data/site.config */ 642);
/* harmony import */ var _shared_icon_icon_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../shared/icon/icon.component */ 1828);
/* harmony import */ var _shared_split_chars__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../shared/split-chars */ 1914);
/* harmony import */ var _shader_background_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./shader-background.component */ 3449);
/* harmony import */ var _spline_scene_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./spline-scene.component */ 8595);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 6124);













const _c0 = ["section"];
const _c1 = ["bg"];
const _c2 = ["wrap"];
const _c3 = ["eyebrow"];
const _c4 = ["sub"];
const _c5 = ["ctas"];
const _c6 = ["bar"];
const _c7 = ["indicator"];
const _c8 = ["spotOuter"];
const _c9 = ["spotInner"];
const _c10 = ["titleLine"];
function HeroComponent_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "app-spline-scene", 34);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("scene", ctx_r0.sceneUrl);
  }
}
function HeroComponent_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "app-spline-scene", 34);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("scene", ctx_r0.sceneUrl);
  }
}
class HeroComponent {
  constructor(zone, media, intro) {
    this.zone = zone;
    this.media = media;
    this.intro = intro;
    this.profile = _data_portfolio_data__WEBPACK_IMPORTED_MODULE_8__.PROFILE;
    this.sceneUrl = _data_site_config__WEBPACK_IMPORTED_MODULE_9__.SITE_CONFIG.splineScene;
    this.title = `${_data_portfolio_data__WEBPACK_IMPORTED_MODULE_8__.PROFILE.displayName}'s Portfolio`;
    /** Shared with the shader, which darkens as the hero scrolls away. */
    this.scrollProgress = {
      value: 0
    };
    /** Whether the Spline robot has been mounted (idle-first). */
    this.splineReady = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "splineReady"
    }] : /* istanbul ignore next */[]));
    this.section = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('section', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "section"
    }] : /* istanbul ignore next */[]));
    this.bg = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('bg', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "bg"
    }] : /* istanbul ignore next */[]));
    this.wrap = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('wrap', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "wrap"
    }] : /* istanbul ignore next */[]));
    this.eyebrow = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('eyebrow', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "eyebrow"
    }] : /* istanbul ignore next */[]));
    this.sub = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('sub', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "sub"
    }] : /* istanbul ignore next */[]));
    this.ctas = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('ctas', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "ctas"
    }] : /* istanbul ignore next */[]));
    this.bar = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('bar', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "bar"
    }] : /* istanbul ignore next */[]));
    this.indicator = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('indicator', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "indicator"
    }] : /* istanbul ignore next */[]));
    this.spotOuter = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('spotOuter', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "spotOuter"
    }] : /* istanbul ignore next */[]));
    this.spotInner = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('spotInner', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "spotInner"
    }] : /* istanbul ignore next */[]));
    this.titleLines = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChildren)('titleLine', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "titleLines"
    }] : /* istanbul ignore next */[]));
    this.subscriptions = new rxjs__WEBPACK_IMPORTED_MODULE_2__.Subscription();
    this.cleanups = [];
    this.isDesktop = media.desktop.matches;
  }
  ngAfterViewInit() {
    const reducedMotion = this.media.reducedMotion.matches;
    this.subscriptions.add(this.media.desktop.changes.subscribe(desktop => {
      this.isDesktop = desktop;
    }));
    this.zone.runOutsideAngular(() => {
      this.ctx = _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.context(() => this.animateBar(reducedMotion), this.section().nativeElement);
      this.bindSpotlight();
      if (!reducedMotion) this.scheduleSpline();
    });
    this.subscriptions.add(this.intro.ready$.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.take)(1)).subscribe(() => this.zone.runOutsideAngular(() => this.ctx?.add(() => this.reveal(reducedMotion)))));
  }
  /** The bottom bar and scroll cue fade in on their own schedule, preloader or not. */
  animateBar(reducedMotion) {
    const indicator = this.indicator().nativeElement;
    _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.set(indicator, {
      xPercent: -50
    });
    if (reducedMotion) return;
    _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.from(this.bar().nativeElement, {
      opacity: 0,
      y: 6,
      duration: 0.6,
      delay: 1.8,
      ease: 'power3.out'
    });
    _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.from(indicator, {
      opacity: 0,
      y: 8,
      duration: 0.6,
      delay: 1.8,
      ease: 'power1.out'
    });
    _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.to(indicator, {
      y: 6,
      duration: 1,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      delay: 2.4
    });
  }
  reveal(reducedMotion) {
    const bg = this.bg().nativeElement;
    const wrap = this.wrap().nativeElement;
    if (reducedMotion) {
      _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.set(bg, {
        opacity: 1
      });
      _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.set(wrap, {
        opacity: 1,
        y: 0
      });
      this.revealText(reducedMotion);
      return;
    }
    _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.fromTo(bg, {
      opacity: 0
    }, {
      opacity: 1,
      duration: 1,
      ease: 'power2.out'
    });
    _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.fromTo(wrap, {
      opacity: 0,
      y: 24
    }, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      delay: 0.15
    });
    // The copy and robot drift up and dim as the hero scrolls away.
    _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.fromTo(wrap, {
      y: 0,
      opacity: 1
    }, {
      y: '-8%',
      opacity: 0.7,
      ease: 'none',
      scrollTrigger: {
        trigger: this.section().nativeElement,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.1,
        onUpdate: self => this.scrollProgress.value = self.progress
      }
    });
    this.revealText(reducedMotion);
  }
  revealText(reducedMotion) {
    const eyebrow = this.eyebrow().nativeElement;
    const sub = this.sub().nativeElement;
    const ctas = this.ctas().nativeElement;
    if (reducedMotion) {
      _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.set([eyebrow, sub, ctas], {
        opacity: 1
      });
      return;
    }
    // Every title line is split, including the one hidden at this breakpoint, so the
    // stagger keeps the reference's pause before the visible letters start.
    const chars = Array.from(this.titleLines()).flatMap(line => (0,_shared_split_chars__WEBPACK_IMPORTED_MODULE_11__.splitChars)(line.nativeElement, {
      wrapWords: line.nativeElement.classList.contains('hero__line--mobile')
    }));
    _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.timeline({
      delay: 0.5
    }).from(eyebrow, {
      y: 8,
      opacity: 0,
      duration: 0.5,
      ease: 'power3.out'
    }).from(chars, {
      y: '110%',
      opacity: 0,
      duration: 0.75,
      ease: 'power4.out',
      stagger: 0.035
    }).from(sub, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out'
    }, '-=0.3').from(ctas, {
      y: 16,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out'
    }, '-=0.4');
  }
  /** Mount the robot once the page is idle, as the reference does. */
  scheduleSpline() {
    const timer = setTimeout(() => {
      const requestIdle = window.requestIdleCallback;
      const show = () => this.zone.run(() => this.splineReady.set(true));
      if (requestIdle) requestIdle(show);else show();
    }, 600);
    this.cleanups.push(() => clearTimeout(timer));
  }
  /** A soft terracotta glow that follows the pointer across the hero on a damped spring. */
  bindSpotlight() {
    const section = this.section().nativeElement;
    const outer = this.spotOuter().nativeElement;
    const inner = this.spotInner().nativeElement;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let vx = 0;
    let vy = 0;
    let last = 0;
    let frame = 0;
    const step = now => {
      const dt = last ? Math.min((now - last) / 1000, 0.064) : 1 / 60;
      last = now;
      vx += (-80 * (x - targetX) - 18 * vx) * dt;
      vy += (-80 * (y - targetY) - 18 * vy) * dt;
      x += vx * dt;
      y += vy * dt;
      outer.style.transform = `translate(${x - 260}px, ${y - 260}px)`;
      inner.style.transform = `translate(${x - 104}px, ${y - 104}px)`;
      const settled = Math.abs(x - targetX) + Math.abs(y - targetY) + Math.abs(vx) + Math.abs(vy) < 0.01;
      frame = settled ? 0 : requestAnimationFrame(step);
      if (settled) last = 0;
    };
    const enter = () => {
      outer.style.opacity = '1';
      inner.style.opacity = '1';
    };
    const leave = () => {
      outer.style.opacity = '0';
      inner.style.opacity = '0';
    };
    const move = event => {
      const rect = section.getBoundingClientRect();
      targetX = event.clientX - rect.left;
      targetY = event.clientY - rect.top;
      if (!frame) frame = requestAnimationFrame(step);
    };
    section.addEventListener('mouseenter', enter);
    section.addEventListener('mouseleave', leave);
    section.addEventListener('mousemove', move);
    this.cleanups.push(() => {
      cancelAnimationFrame(frame);
      section.removeEventListener('mouseenter', enter);
      section.removeEventListener('mouseleave', leave);
      section.removeEventListener('mousemove', move);
    });
  }
  ngOnDestroy() {
    this.subscriptions.unsubscribe();
    this.ctx?.revert();
    this.cleanups.forEach(cleanup => cleanup());
  }
  static {
    this.ɵfac = function HeroComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || HeroComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_media_service__WEBPACK_IMPORTED_MODULE_6__.MediaService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_core_intro_service__WEBPACK_IMPORTED_MODULE_5__.IntroService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
      type: HeroComponent,
      selectors: [["app-hero"]],
      viewQuery: function HeroComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuerySignal"](ctx.section, _c0, 5)(ctx.bg, _c1, 5)(ctx.wrap, _c2, 5)(ctx.eyebrow, _c3, 5)(ctx.sub, _c4, 5)(ctx.ctas, _c5, 5)(ctx.bar, _c6, 5)(ctx.indicator, _c7, 5)(ctx.spotOuter, _c8, 5)(ctx.spotInner, _c9, 5)(ctx.titleLines, _c10, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryAdvance"](11);
        }
      },
      decls: 61,
      vars: 11,
      consts: [["section", ""], ["bg", ""], ["spotOuter", ""], ["spotInner", ""], ["wrap", ""], ["eyebrow", ""], ["titleLine", ""], ["sub", ""], ["ctas", ""], ["bar", ""], ["indicator", ""], ["id", "hero", "aria-label", "Hero \u2014 The Arrival", "appSection", "hero", 1, "hero", 3, "sectionThreshold"], [1, "hero__bg"], [3, "progress"], [1, "hero__spot", "hero__spot--outer"], [1, "hero__spot", "hero__spot--inner"], [1, "hero__wrap"], [1, "hero__left"], [1, "hero__text"], [1, "hero__head"], ["aria-hidden", "true", 1, "hero__accent"], [1, "hero__titles"], [1, "hero__eyebrow"], [1, "hero__title"], [1, "sr-only"], ["aria-hidden", "true", 1, "hero__line", "hero__line--mobile"], ["aria-hidden", "true", 1, "hero__line", "hero__line--first"], ["aria-hidden", "true", 1, "hero__line", "hero__line--second"], [1, "hero__sub"], [1, "hero__ctas"], ["download", "", 1, "btn", "btn--primary", "btn--ring", 3, "href"], ["name", "download"], ["href", "#contact", 1, "btn", "btn--outline", "btn--ring"], [1, "hero__right"], [3, "scene"], [1, "hero__mobile-robot-box"], [1, "hero__mobile-robot"], ["aria-hidden", "true", 1, "hero__bar"], [1, "hero__bar-left"], [1, "hero__bar-mid"], [1, "hero__scroll"], [1, "hero__pill"], [1, "hero__dot"], [1, "hero__bar-right"], [1, "hero__status"]],
      template: function HeroComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "section", 11, 0)(2, "div", 12, 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](4, "app-shader-background", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](5, "div", 14, 2)(7, "div", 15, 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "div", 16, 4)(11, "div", 17)(12, "div", 18)(13, "div", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](14, "div", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](15, "div", 21)(16, "p", 22, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](18, "01 \u00B7 The Arrival");
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](19, "h1", 23)(20, "span", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](21);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](22, "span", 25, 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](24);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](25, "span", 26, 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](27);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](28, "span", 27, 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](30, "Portfolio");
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](31, "p", 28, 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](33);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](34, "div", 29, 8)(36, "a", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](37);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](38, "app-icon", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](39, "a", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](40, "Contact Me");
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](41, "div", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](42, HeroComponent_Conditional_42_Template, 1, 1, "app-spline-scene", 34);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](43, "div", 35)(44, "div", 36);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](45, HeroComponent_Conditional_45_Template, 1, 1, "app-spline-scene", 34);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](46, "div", 37, 9)(48, "span", 38);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](49);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](50, "div", 39)(51, "div", 40, 10)(53, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](54, "scroll");
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](55, "div", 41);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](56, "div", 42);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](57, "div", 43);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](58, "div", 44);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](59, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](60, "Available for work");
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("sectionThreshold", 0.3);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("progress", ctx.scrollProgress);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](17);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx.title);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx.title);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"]("", ctx.profile.displayName, "'s");
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx.profile.tagline);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("href", ctx.profile.resume.href, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵsanitizeUrl"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", ctx.profile.resume.label, " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.splineReady() && ctx.isDesktop ? 42 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.splineReady() && !ctx.isDesktop ? 45 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx.profile.stack.join(" \u00B7 "));
        }
      },
      dependencies: [_shared_icon_icon_component__WEBPACK_IMPORTED_MODULE_10__.IconComponent, _core_section_observer_directive__WEBPACK_IMPORTED_MODULE_7__.SectionObserverDirective, _shader_background_component__WEBPACK_IMPORTED_MODULE_12__.ShaderBackgroundComponent, _spline_scene_component__WEBPACK_IMPORTED_MODULE_13__.SplineSceneComponent],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n.hero[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 100vh;\n  height: 100svh;\n  overflow: hidden;\n}\n.hero__bg[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  z-index: 0;\n  opacity: 0;\n}\n.hero__spot[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  border-radius: 9999px;\n  pointer-events: none;\n  opacity: 0;\n}\n.hero__spot--outer[_ngcontent-%COMP%] {\n  z-index: 5;\n  width: 520px;\n  height: 520px;\n  background: radial-gradient(circle at center, rgba(200, 96, 42, 0.12) 0%, rgba(200, 96, 42, 0.05) 45%, transparent 75%);\n  filter: blur(40px);\n  transition: opacity 0.5s var(--%NS%ease-default);\n}\n.hero__spot--inner[_ngcontent-%COMP%] {\n  width: 208px;\n  height: 208px;\n  background: radial-gradient(circle at center, rgba(232, 137, 90, 0.22) 0%, rgba(200, 96, 42, 0.1) 50%, transparent 80%);\n  filter: blur(18px);\n  transition: opacity 0.3s var(--%NS%ease-default);\n}\n.hero__wrap[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  opacity: 0;\n}\n.hero__left[_ngcontent-%COMP%] {\n  flex: 0 1 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  gap: 24px;\n  padding: 0 32px;\n}\n@media (min-width: 48rem) {\n  .hero__left[_ngcontent-%COMP%] {\n    flex-basis: 56%;\n    padding: 0 64px;\n  }\n}\n@media (min-width: 64rem) {\n  .hero__left[_ngcontent-%COMP%] {\n    padding: 0 96px;\n  }\n}\n.hero__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 20px;\n}\n@media (min-width: 48rem) {\n  .hero__text[_ngcontent-%COMP%] {\n    gap: 50px;\n  }\n}\n.hero__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 20px;\n}\n.hero__accent[_ngcontent-%COMP%] {\n  flex: none;\n  width: 3px;\n  height: 80px;\n  margin-top: 6px;\n  border-radius: 2px;\n  background: linear-gradient(to bottom, #c8602a, rgba(200, 96, 42, 0.1));\n}\n@media (min-width: 48rem) {\n  .hero__accent[_ngcontent-%COMP%] {\n    height: 150px;\n  }\n}\n.hero__titles[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.hero__eyebrow[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 15px;\n  letter-spacing: 0.2em;\n  text-transform: uppercase;\n  color: var(--%NS%terracotta-text);\n}\n.hero__title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 700;\n  font-size: 30px;\n  line-height: 1.2;\n  letter-spacing: -0.03em;\n  color: var(--%NS%foreground);\n  will-change: transform;\n}\n@media (min-width: 40rem) {\n  .hero__title[_ngcontent-%COMP%] {\n    font-size: 36px;\n  }\n}\n@media (min-width: 48rem) {\n  .hero__title[_ngcontent-%COMP%] {\n    font-size: 40px;\n  }\n}\n@media (min-width: 64rem) {\n  .hero__title[_ngcontent-%COMP%] {\n    font-size: 52px;\n  }\n}\n@media (min-width: 80rem) {\n  .hero__title[_ngcontent-%COMP%] {\n    font-size: 64px;\n  }\n}\n.hero__line[_ngcontent-%COMP%] {\n  display: none;\n}\n.hero__line--mobile[_ngcontent-%COMP%] {\n  display: block;\n}\n@media (min-width: 48rem) {\n  .hero__line--mobile[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@media (min-width: 48rem) {\n  .hero__line--first[_ngcontent-%COMP%], .hero__line--second[_ngcontent-%COMP%] {\n    display: block;\n    white-space: nowrap;\n  }\n}\n@media (min-width: 48rem) {\n  .hero__line--first[_ngcontent-%COMP%] {\n    margin-bottom: 24px;\n  }\n}\n.hero__line--second[_ngcontent-%COMP%] {\n  color: var(--%NS%terracotta);\n}\n.hero__sub[_ngcontent-%COMP%] {\n  max-width: 500px;\n  font-family: var(--%NS%font-body);\n  font-size: 18px;\n  line-height: 1.625;\n  color: var(--%NS%muted-foreground);\n}\n.hero__ctas[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.hero__right[_ngcontent-%COMP%] {\n  display: none;\n}\n@media (min-width: 48rem) {\n  .hero__right[_ngcontent-%COMP%] {\n    position: relative;\n    display: flex;\n    flex: 0 1 44%;\n    height: 100%;\n    overflow: hidden;\n  }\n}\n.hero__mobile-robot-box[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 112px;\n  bottom: 112px;\n  right: 0;\n  z-index: 4;\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  pointer-events: none;\n}\n@media (min-width: 48rem) {\n  .hero__mobile-robot-box[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.hero__mobile-robot[_ngcontent-%COMP%] {\n  width: 180px;\n  height: 180px;\n  margin-right: -40px;\n  opacity: 0.4;\n}\n@media (min-width: 40rem) {\n  .hero__mobile-robot[_ngcontent-%COMP%] {\n    width: 220px;\n    height: 220px;\n  }\n}\n.hero__bar[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  z-index: 20;\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  align-items: center;\n  padding: 12px 32px;\n  border-top: 1px solid rgba(42, 50, 64, 0.8);\n  background: rgba(26, 30, 36, 0.4);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n}\n@media (min-width: 48rem) {\n  .hero__bar[_ngcontent-%COMP%] {\n    padding: 12px 64px;\n  }\n}\n@media (min-width: 64rem) {\n  .hero__bar[_ngcontent-%COMP%] {\n    padding: 12px 96px;\n  }\n}\n.hero__bar-left[_ngcontent-%COMP%] {\n  display: none;\n  font-family: var(--%NS%font-mono);\n  font-size: 11px;\n  line-height: 1.6;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n  color: var(--%NS%muted-foreground);\n}\n@media (min-width: 48rem) {\n  .hero__bar-left[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n.hero__bar-mid[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.hero__bar-right[_ngcontent-%COMP%] {\n  display: none;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 6px;\n}\n@media (min-width: 48rem) {\n  .hero__bar-right[_ngcontent-%COMP%] {\n    display: flex;\n  }\n}\n.hero__bar-right[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 11px;\n  line-height: 1.6;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: var(--%NS%foreground);\n}\n.hero__status[_ngcontent-%COMP%] {\n  width: 5px;\n  height: 5px;\n  border-radius: 9999px;\n  background: var(--%NS%success);\n  box-shadow: 0 0 6px var(--%NS%success);\n}\n.hero__scroll[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 32px;\n  left: 50%;\n  z-index: 20;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n}\n.hero__scroll[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 12px;\n  line-height: 16px;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n  color: var(--%NS%muted-foreground);\n}\n.hero__pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n  width: 20px;\n  height: 40px;\n  overflow: hidden;\n  border: 1px solid var(--%NS%border);\n  border-radius: 9999px;\n}\n.hero__dot[_ngcontent-%COMP%] {\n  width: 3px;\n  height: 6px;\n  border-radius: 9999px;\n  background: var(--%NS%terracotta);\n  animation: scrollDot 1.5s ease-in-out 2.4s infinite;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2VjdGlvbnMvaGVyby9oZXJvLmNvbXBvbmVudC5zY3NzIiwid2VicGFjazovLy4vc3JjL3N0eWxlcy9fbWl4aW5zLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBRUE7RUFDRSxjQUFBO0FBREY7O0FBSUE7RUFDRSxrQkFBQTtFQUNBLFdBQUE7RUFDQSxhQUFBO0VBQ0EsY0FBQTtFQUNBLGdCQUFBO0FBREY7QUFHRTtFQUNFLGtCQUFBO0VBQ0EsUUFBQTtFQUNBLFVBQUE7RUFDQSxVQUFBO0FBREo7QUFJRTtFQUNFLGtCQUFBO0VBQ0EsTUFBQTtFQUNBLE9BQUE7RUFDQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsVUFBQTtBQUZKO0FBSUk7RUFDRSxVQUFBO0VBQ0EsWUFBQTtFQUNBLGFBQUE7RUFDQSx1SEFBQTtFQUNBLGtCQUFBO0VBQ0EsNENBQUE7QUFGTjtBQUtJO0VBQ0UsWUFBQTtFQUNBLGFBQUE7RUFDQSx1SEFBQTtFQUNBLGtCQUFBO0VBQ0EsNENBQUE7QUFITjtBQU9FO0VBQ0Usa0JBQUE7RUFDQSxRQUFBO0VBQ0EsV0FBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFVBQUE7QUFMSjtBQVVFO0VBR0UsY0FBQTtFQUNBLGFBQUE7RUFDQSxzQkFBQTtFQUNBLHVCQUFBO0VBQ0EsU0FBQTtFQUNBLGVBQUE7QUFWSjtBQzVDRTtFRDhDQTtJQVdJLGVBQUE7SUFDQSxlQUFBO0VBVEo7QUFDRjtBQ2xERTtFRDhDQTtJQWdCSSxlQUFBO0VBUko7QUFDRjtBQVdFO0VBQ0UsYUFBQTtFQUNBLHNCQUFBO0VBQ0EsdUJBQUE7RUFDQSxTQUFBO0FBVEo7QUM3REU7RURrRUE7SUFPSSxTQUFBO0VBUko7QUFDRjtBQVdFO0VBQ0UsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsU0FBQTtBQVRKO0FBWUU7RUFDRSxVQUFBO0VBQ0EsVUFBQTtFQUNBLFlBQUE7RUFDQSxlQUFBO0VBQ0Esa0JBQUE7RUFDQSx1RUFBQTtBQVZKO0FDL0VFO0VEbUZBO0lBU0ksYUFBQTtFQVRKO0FBQ0Y7QUFZRTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLFFBQUE7QUFWSjtBQWFFO0VBQ0UsNkJBQUE7RUFDQSxlQUFBO0VBQ0EscUJBQUE7RUFDQSx5QkFBQTtFQUNBLDZCQUFBO0FBWEo7QUFnQkU7RUFDRSxnQ0FBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsdUJBQUE7RUFDQSx3QkFBQTtFQUNBLHNCQUFBO0FBZEo7QUN6R0U7RURnSEE7SUFVSSxlQUFBO0VBYko7QUFDRjtBQzlHRTtFRGdIQTtJQWNJLGVBQUE7RUFaSjtBQUNGO0FDbkhFO0VEZ0hBO0lBa0JJLGVBQUE7RUFYSjtBQUNGO0FDeEhFO0VEZ0hBO0lBc0JJLGVBQUE7RUFWSjtBQUNGO0FBYUU7RUFDRSxhQUFBO0FBWEo7QUFjSTtFQUNFLGNBQUE7QUFaTjtBQ25JRTtFRDhJRTtJQUlJLGFBQUE7RUFYTjtBQUNGO0FDeElFO0VEc0pFO0lBR0ksY0FBQTtJQUNBLG1CQUFBO0VBYk47QUFDRjtBQzlJRTtFRDhKRTtJQUVJLG1CQUFBO0VBZE47QUFDRjtBQWlCSTtFQUNFLHdCQUFBO0FBZk47QUFtQkU7RUFDRSxnQkFBQTtFQUNBLDZCQUFBO0VBQ0EsZUFBQTtFQUNBLGtCQUFBO0VBQ0EsOEJBQUE7QUFqQko7QUFvQkU7RUFDRSxhQUFBO0VBQ0EsU0FBQTtBQWxCSjtBQXFCRTtFQUNFLGFBQUE7QUFuQko7QUNwS0U7RURzTEE7SUFJSSxrQkFBQTtJQUNBLGFBQUE7SUFDQSxhQUFBO0lBQ0EsWUFBQTtJQUNBLGdCQUFBO0VBbEJKO0FBQ0Y7QUFxQkU7RUFDRSxrQkFBQTtFQUNBLFVBQUE7RUFDQSxhQUFBO0VBQ0EsUUFBQTtFQUNBLFVBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSx5QkFBQTtFQUNBLG9CQUFBO0FBbkJKO0FDeExFO0VEa01BO0lBWUksYUFBQTtFQWxCSjtBQUNGO0FBcUJFO0VBQ0UsWUFBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFlBQUE7QUFuQko7QUNuTUU7RURrTkE7SUFPSSxZQUFBO0lBQ0EsYUFBQTtFQWxCSjtBQUNGO0FBcUJFO0VBQ0Usa0JBQUE7RUFDQSxPQUFBO0VBQ0EsUUFBQTtFQUNBLFNBQUE7RUFDQSxXQUFBO0VBQ0EsYUFBQTtFQUNBLGdEQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLDJDQUFBO0VBQ0EsaUNBQUE7RUFDQSxrQ0FBQTtFQUNBLDBCQUFBO0FBbkJKO0FDeE5FO0VEOE5BO0lBZ0JJLGtCQUFBO0VBbEJKO0FBQ0Y7QUM3TkU7RUQ4TkE7SUFvQkksa0JBQUE7RUFqQko7QUFDRjtBQW9CRTtFQUNFLGFBQUE7RUFDQSw2QkFBQTtFQUNBLGVBQUE7RUFDQSxnQkFBQTtFQUNBLHFCQUFBO0VBQ0EseUJBQUE7RUFDQSw4QkFBQTtBQWxCSjtBQzNPRTtFRHNQQTtJQVVJLGNBQUE7RUFqQko7QUFDRjtBQW9CRTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0FBbEJKO0FBcUJFO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EseUJBQUE7RUFDQSxRQUFBO0FBbkJKO0FDM1BFO0VEMFFBO0lBT0ksYUFBQTtFQWxCSjtBQUNGO0FBb0JJO0VBQ0UsNkJBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxzQkFBQTtFQUNBLHlCQUFBO0VBQ0Esd0JBQUE7QUFsQk47QUFzQkU7RUFDRSxVQUFBO0VBQ0EsV0FBQTtFQUNBLHFCQUFBO0VBQ0EsMEJBQUE7RUFDQSxrQ0FBQTtBQXBCSjtBQXVCRTtFQUNFLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLFNBQUE7RUFDQSxXQUFBO0VBQ0EsYUFBQTtFQUNBLHNCQUFBO0VBQ0EsbUJBQUE7RUFDQSxRQUFBO0FBckJKO0FBdUJJO0VBQ0UsNkJBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxxQkFBQTtFQUNBLHlCQUFBO0VBQ0EsOEJBQUE7QUFyQk47QUF5QkU7RUFDRSxhQUFBO0VBQ0EsdUJBQUE7RUFDQSx1QkFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsZ0JBQUE7RUFDQSwrQkFBQTtFQUNBLHFCQUFBO0FBdkJKO0FBMEJFO0VBQ0UsVUFBQTtFQUNBLFdBQUE7RUFDQSxxQkFBQTtFQUNBLDZCQUFBO0VBQ0EsbURBQUE7QUF4QkoiLCJzb3VyY2VzQ29udGVudCI6WyJAdXNlICdtaXhpbnMnIGFzICo7XG5cbjpob3N0IHtcbiAgZGlzcGxheTogYmxvY2s7XG59XG5cbi5oZXJvIHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICB3aWR0aDogMTAwJTtcbiAgaGVpZ2h0OiAxMDB2aDtcbiAgaGVpZ2h0OiAxMDBzdmg7XG4gIG92ZXJmbG93OiBoaWRkZW47XG5cbiAgJl9fYmcge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBpbnNldDogMDtcbiAgICB6LWluZGV4OiAwO1xuICAgIG9wYWNpdHk6IDA7XG4gIH1cblxuICAmX19zcG90IHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiAwO1xuICAgIGxlZnQ6IDA7XG4gICAgYm9yZGVyLXJhZGl1czogOTk5OXB4O1xuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICAgIG9wYWNpdHk6IDA7XG5cbiAgICAmLS1vdXRlciB7XG4gICAgICB6LWluZGV4OiA1O1xuICAgICAgd2lkdGg6IDUyMHB4O1xuICAgICAgaGVpZ2h0OiA1MjBweDtcbiAgICAgIGJhY2tncm91bmQ6IHJhZGlhbC1ncmFkaWVudChjaXJjbGUgYXQgY2VudGVyLCByZ2JhKDIwMCwgOTYsIDQyLCAwLjEyKSAwJSwgcmdiYSgyMDAsIDk2LCA0MiwgMC4wNSkgNDUlLCB0cmFuc3BhcmVudCA3NSUpO1xuICAgICAgZmlsdGVyOiBibHVyKDQwcHgpO1xuICAgICAgdHJhbnNpdGlvbjogb3BhY2l0eSAwLjVzIHZhcigtLWVhc2UtZGVmYXVsdCk7XG4gICAgfVxuXG4gICAgJi0taW5uZXIge1xuICAgICAgd2lkdGg6IDIwOHB4O1xuICAgICAgaGVpZ2h0OiAyMDhweDtcbiAgICAgIGJhY2tncm91bmQ6IHJhZGlhbC1ncmFkaWVudChjaXJjbGUgYXQgY2VudGVyLCByZ2JhKDIzMiwgMTM3LCA5MCwgMC4yMikgMCUsIHJnYmEoMjAwLCA5NiwgNDIsIDAuMSkgNTAlLCB0cmFuc3BhcmVudCA4MCUpO1xuICAgICAgZmlsdGVyOiBibHVyKDE4cHgpO1xuICAgICAgdHJhbnNpdGlvbjogb3BhY2l0eSAwLjNzIHZhcigtLWVhc2UtZGVmYXVsdCk7XG4gICAgfVxuICB9XG5cbiAgJl9fd3JhcCB7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIGluc2V0OiAwO1xuICAgIHotaW5kZXg6IDEwO1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBvcGFjaXR5OiAwO1xuICB9XG5cbiAgLy8gS2VlcHMgZmxleCdzIGRlZmF1bHQgbWluLXdpZHRoOmF1dG86IHRoZSBub3dyYXAgdGl0bGUgd2lkZW5zIHRoaXMgY29sdW1uIChhbmRcbiAgLy8gbmFycm93cyB0aGUgcm9ib3Qncykgd2hlbiB0aGUgbmFtZSBpcyBsb25nLCBhcyBpbiB0aGUgcmVmZXJlbmNlLlxuICAmX19sZWZ0IHtcbiAgICAvLyBCZWxvdyBtZCB0aGUgY29weSBnZXRzIHRoZSBmdWxsIHdpZHRoICh0aGUgcmVmZXJlbmNlJ3Mgbm93cmFwIHRpdGxlIGZvcmNlZCB0aGVcbiAgICAvLyBzYW1lLCBieSBvdmVyZmxvd2luZyk7IHRoZSB3cmFwcGFibGUgdGl0bGUgdGhlbiBicmVha3MgYmV0d2VlbiB3b3Jkcy5cbiAgICBmbGV4OiAwIDEgMTAwJTtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgZ2FwOiAyNHB4O1xuICAgIHBhZGRpbmc6IDAgMzJweDtcblxuICAgIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgICBmbGV4LWJhc2lzOiA1NiU7XG4gICAgICBwYWRkaW5nOiAwIDY0cHg7XG4gICAgfVxuXG4gICAgQGluY2x1ZGUgdXAobGcpIHtcbiAgICAgIHBhZGRpbmc6IDAgOTZweDtcbiAgICB9XG4gIH1cblxuICAmX190ZXh0IHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XG4gICAgZ2FwOiAyMHB4O1xuXG4gICAgQGluY2x1ZGUgdXAobWQpIHtcbiAgICAgIGdhcDogNTBweDtcbiAgICB9XG4gIH1cblxuICAmX19oZWFkIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0O1xuICAgIGdhcDogMjBweDtcbiAgfVxuXG4gICZfX2FjY2VudCB7XG4gICAgZmxleDogbm9uZTtcbiAgICB3aWR0aDogM3B4O1xuICAgIGhlaWdodDogODBweDtcbiAgICBtYXJnaW4tdG9wOiA2cHg7XG4gICAgYm9yZGVyLXJhZGl1czogMnB4O1xuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCh0byBib3R0b20sICNjODYwMmEsIHJnYmEoMjAwLCA5NiwgNDIsIDAuMSkpO1xuXG4gICAgQGluY2x1ZGUgdXAobWQpIHtcbiAgICAgIGhlaWdodDogMTUwcHg7XG4gICAgfVxuICB9XG5cbiAgJl9fdGl0bGVzIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgZ2FwOiA4cHg7XG4gIH1cblxuICAmX19leWVicm93IHtcbiAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1tb25vKTtcbiAgICBmb250LXNpemU6IDE1cHg7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuMmVtO1xuICAgIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gICAgY29sb3I6IHZhcigtLXRlcnJhY290dGEtdGV4dCk7XG4gIH1cblxuICAvLyBPbmUgc3RlcCBzbWFsbGVyIHRoYW4gdGhlIHJlZmVyZW5jZSBmcm9tIG1kIHVwOiB0aGUgZnVsbCBuYW1lIGlzIGxvbmdlciB0aGFuIHRoZVxuICAvLyByZWZlcmVuY2UncywgYW5kIHRoaXMga2VlcHMgdGhlIGNvcHkvcm9ib3Qgc3BsaXQgaWRlbnRpY2FsIGF0IDE0NDBweCBhbmQgd2lkZXIuXG4gICZfX3RpdGxlIHtcbiAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1kaXNwbGF5KTtcbiAgICBmb250LXdlaWdodDogNzAwO1xuICAgIGZvbnQtc2l6ZTogMzBweDtcbiAgICBsaW5lLWhlaWdodDogMS4yO1xuICAgIGxldHRlci1zcGFjaW5nOiAtMC4wM2VtO1xuICAgIGNvbG9yOiB2YXIoLS1mb3JlZ3JvdW5kKTtcbiAgICB3aWxsLWNoYW5nZTogdHJhbnNmb3JtO1xuXG4gICAgQGluY2x1ZGUgdXAoc20pIHtcbiAgICAgIGZvbnQtc2l6ZTogMzZweDtcbiAgICB9XG5cbiAgICBAaW5jbHVkZSB1cChtZCkge1xuICAgICAgZm9udC1zaXplOiA0MHB4O1xuICAgIH1cblxuICAgIEBpbmNsdWRlIHVwKGxnKSB7XG4gICAgICBmb250LXNpemU6IDUycHg7XG4gICAgfVxuXG4gICAgQGluY2x1ZGUgdXAoeGwpIHtcbiAgICAgIGZvbnQtc2l6ZTogNjRweDtcbiAgICB9XG4gIH1cblxuICAmX19saW5lIHtcbiAgICBkaXNwbGF5OiBub25lO1xuXG4gICAgLy8gU2luZ2xlIGxpbmUgb24gc21hbGwgc2NyZWVucywgd3JhcHBpbmcgYmV0d2VlbiB3b3JkcyByYXRoZXIgdGhhbiBjbGlwcGluZy5cbiAgICAmLS1tb2JpbGUge1xuICAgICAgZGlzcGxheTogYmxvY2s7XG5cbiAgICAgIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgJi0tZmlyc3QsXG4gICAgJi0tc2Vjb25kIHtcbiAgICAgIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgICAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgICAgfVxuICAgIH1cblxuICAgICYtLWZpcnN0IHtcbiAgICAgIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgICAgIG1hcmdpbi1ib3R0b206IDI0cHg7XG4gICAgICB9XG4gICAgfVxuXG4gICAgJi0tc2Vjb25kIHtcbiAgICAgIGNvbG9yOiB2YXIoLS10ZXJyYWNvdHRhKTtcbiAgICB9XG4gIH1cblxuICAmX19zdWIge1xuICAgIG1heC13aWR0aDogNTAwcHg7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtYm9keSk7XG4gICAgZm9udC1zaXplOiAxOHB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxLjYyNTtcbiAgICBjb2xvcjogdmFyKC0tbXV0ZWQtZm9yZWdyb3VuZCk7XG4gIH1cblxuICAmX19jdGFzIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGdhcDogMTJweDtcbiAgfVxuXG4gICZfX3JpZ2h0IHtcbiAgICBkaXNwbGF5OiBub25lO1xuXG4gICAgQGluY2x1ZGUgdXAobWQpIHtcbiAgICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4OiAwIDEgNDQlO1xuICAgICAgaGVpZ2h0OiAxMDAlO1xuICAgICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICB9XG4gIH1cblxuICAmX19tb2JpbGUtcm9ib3QtYm94IHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiAxMTJweDtcbiAgICBib3R0b206IDExMnB4O1xuICAgIHJpZ2h0OiAwO1xuICAgIHotaW5kZXg6IDQ7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGp1c3RpZnktY29udGVudDogZmxleC1lbmQ7XG4gICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG5cbiAgICBAaW5jbHVkZSB1cChtZCkge1xuICAgICAgZGlzcGxheTogbm9uZTtcbiAgICB9XG4gIH1cblxuICAmX19tb2JpbGUtcm9ib3Qge1xuICAgIHdpZHRoOiAxODBweDtcbiAgICBoZWlnaHQ6IDE4MHB4O1xuICAgIG1hcmdpbi1yaWdodDogLTQwcHg7XG4gICAgb3BhY2l0eTogMC40O1xuXG4gICAgQGluY2x1ZGUgdXAoc20pIHtcbiAgICAgIHdpZHRoOiAyMjBweDtcbiAgICAgIGhlaWdodDogMjIwcHg7XG4gICAgfVxuICB9XG5cbiAgJl9fYmFyIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgbGVmdDogMDtcbiAgICByaWdodDogMDtcbiAgICBib3R0b206IDA7XG4gICAgei1pbmRleDogMjA7XG4gICAgZGlzcGxheTogZ3JpZDtcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdCgzLCBtaW5tYXgoMCwgMWZyKSk7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBwYWRkaW5nOiAxMnB4IDMycHg7XG4gICAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHJnYmEoNDIsIDUwLCA2NCwgMC44KTtcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDI2LCAzMCwgMzYsIDAuNCk7XG4gICAgLXdlYmtpdC1iYWNrZHJvcC1maWx0ZXI6IGJsdXIoNHB4KTtcbiAgICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoNHB4KTtcblxuICAgIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgICBwYWRkaW5nOiAxMnB4IDY0cHg7XG4gICAgfVxuXG4gICAgQGluY2x1ZGUgdXAobGcpIHtcbiAgICAgIHBhZGRpbmc6IDEycHggOTZweDtcbiAgICB9XG4gIH1cblxuICAmX19iYXItbGVmdCB7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1tb25vKTtcbiAgICBmb250LXNpemU6IDExcHg7XG4gICAgbGluZS1oZWlnaHQ6IDEuNjtcbiAgICBsZXR0ZXItc3BhY2luZzogMC4xZW07XG4gICAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgICBjb2xvcjogdmFyKC0tbXV0ZWQtZm9yZWdyb3VuZCk7XG5cbiAgICBAaW5jbHVkZSB1cChtZCkge1xuICAgICAgZGlzcGxheTogYmxvY2s7XG4gICAgfVxuICB9XG5cbiAgJl9fYmFyLW1pZCB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICB9XG5cbiAgJl9fYmFyLXJpZ2h0IHtcbiAgICBkaXNwbGF5OiBub25lO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcbiAgICBnYXA6IDZweDtcblxuICAgIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgIH1cblxuICAgIHNwYW4ge1xuICAgICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtbW9ubyk7XG4gICAgICBmb250LXNpemU6IDExcHg7XG4gICAgICBsaW5lLWhlaWdodDogMS42O1xuICAgICAgbGV0dGVyLXNwYWNpbmc6IDAuMDhlbTtcbiAgICAgIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gICAgICBjb2xvcjogdmFyKC0tZm9yZWdyb3VuZCk7XG4gICAgfVxuICB9XG5cbiAgJl9fc3RhdHVzIHtcbiAgICB3aWR0aDogNXB4O1xuICAgIGhlaWdodDogNXB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDk5OTlweDtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1zdWNjZXNzKTtcbiAgICBib3gtc2hhZG93OiAwIDAgNnB4IHZhcigtLXN1Y2Nlc3MpO1xuICB9XG5cbiAgJl9fc2Nyb2xsIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgYm90dG9tOiAzMnB4O1xuICAgIGxlZnQ6IDUwJTtcbiAgICB6LWluZGV4OiAyMDtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBnYXA6IDhweDtcblxuICAgIHNwYW4ge1xuICAgICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtbW9ubyk7XG4gICAgICBmb250LXNpemU6IDEycHg7XG4gICAgICBsaW5lLWhlaWdodDogMTZweDtcbiAgICAgIGxldHRlci1zcGFjaW5nOiAwLjFlbTtcbiAgICAgIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gICAgICBjb2xvcjogdmFyKC0tbXV0ZWQtZm9yZWdyb3VuZCk7XG4gICAgfVxuICB9XG5cbiAgJl9fcGlsbCB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICB3aWR0aDogMjBweDtcbiAgICBoZWlnaHQ6IDQwcHg7XG4gICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xuICAgIGJvcmRlci1yYWRpdXM6IDk5OTlweDtcbiAgfVxuXG4gICZfX2RvdCB7XG4gICAgd2lkdGg6IDNweDtcbiAgICBoZWlnaHQ6IDZweDtcbiAgICBib3JkZXItcmFkaXVzOiA5OTk5cHg7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tdGVycmFjb3R0YSk7XG4gICAgYW5pbWF0aW9uOiBzY3JvbGxEb3QgMS41cyBlYXNlLWluLW91dCAyLjRzIGluZmluaXRlO1xuICB9XG59XG4iLCJAdXNlICdzYXNzOm1hcCc7XG5cbi8vIFNhbWUgYnJlYWtwb2ludHMgYXMgdGhlIHJlZmVyZW5jZSAoVGFpbHdpbmQgdjQgZGVmYXVsdHMsIG1pbi13aWR0aCBvbmx5KS5cbiRicmVha3BvaW50czogKFxuICBzbTogNDByZW0sXG4gIG1kOiA0OHJlbSxcbiAgbGc6IDY0cmVtLFxuICB4bDogODByZW0sXG4pO1xuXG5AbWl4aW4gdXAoJGJwKSB7XG4gIEBtZWRpYSAobWluLXdpZHRoOiBtYXAuZ2V0KCRicmVha3BvaW50cywgJGJwKSkge1xuICAgIEBjb250ZW50O1xuICB9XG59XG5cbi8vIEV2ZXJ5IGhvdmVyIHN0eWxlIGxpdmVzIGJlaGluZCAoaG92ZXI6IGhvdmVyKSBzbyB0YXBzIG5ldmVyIGxlYXZlIHN0aWNreSBzdGF0ZXMuXG5AbWl4aW4gY2FuLWhvdmVyIHtcbiAgQG1lZGlhIChob3ZlcjogaG92ZXIpIHtcbiAgICBAY29udGVudDtcbiAgfVxufVxuXG5AbWl4aW4gaG92ZXIge1xuICBAaW5jbHVkZSBjYW4taG92ZXIge1xuICAgICY6aG92ZXIge1xuICAgICAgQGNvbnRlbnQ7XG4gICAgfVxuICB9XG59XG5cbkBtaXhpbiBsaW5lLWNsYW1wKCRsaW5lcykge1xuICBkaXNwbGF5OiAtd2Via2l0LWJveDtcbiAgLXdlYmtpdC1ib3gtb3JpZW50OiB2ZXJ0aWNhbDtcbiAgLXdlYmtpdC1saW5lLWNsYW1wOiAkbGluZXM7XG4gIG92ZXJmbG93OiBoaWRkZW47XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}

/***/ },

/***/ 3449
/*!**************************************************************!*\
  !*** ./src/app/sections/hero/shader-background.component.ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ShaderBackgroundComponent: () => (/* binding */ ShaderBackgroundComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _core_media_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../core/media.service */ 6657);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 6124);



const _c0 = ["canvas"];
const VERTEX_SHADER = `
attribute vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`;
// Slow fbm noise drifting between steel and warm umber, with a soft vignette that
// darkens as the hero scrolls away.
const FRAGMENT_SHADER = `
precision mediump float;
uniform float uTime;
uniform vec2 uResolution;
uniform float uScrollProgress;
float hash(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float smoothNoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash(i); float b = hash(i + vec2(1.0, 0.0)); float c = hash(i + vec2(0.0, 1.0)); float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) { float v = 0.0; float amp = 0.5; for (int i = 0; i < 4; i++) { v += amp * smoothNoise(p); p *= 2.1; amp *= 0.5; } return v; }
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 p = uv * 2.5;
  vec2 q = vec2(fbm(p + vec2(uTime * 0.04, uTime * 0.02)), fbm(p + vec2(1.7, 9.2)));
  float n = fbm(p + 0.8 * q + vec2(uTime * 0.015));
  vec3 colorA = vec3(0.102, 0.118, 0.141);
  vec3 colorB = vec3(0.137, 0.118, 0.098);
  vec3 color = mix(colorA, colorB, n * 0.65);
  vec2 vig = uv * (1.0 - uv.yx);
  float vign = pow(vig.x * vig.y * 15.0, 0.25);
  color = color * (0.9 + 0.1 * vign);
  color = mix(color, colorA * 0.82, uScrollProgress * 0.4);
  gl_FragColor = vec4(color, 1.0);
}`;
/** Full-bleed animated noise behind the hero, drawn only while on screen. */
class ShaderBackgroundComponent {
  constructor(zone, media) {
    this.zone = zone;
    this.media = media;
    /** Hero scroll progress (0–1), written by the hero's ScrollTrigger. */
    this.progress = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)({
      value: 0
    }, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "progress"
    }] : /* istanbul ignore next */[]));
    this.canvas = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('canvas', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "canvas"
    }] : /* istanbul ignore next */[]));
  }
  ngAfterViewInit() {
    this.zone.runOutsideAngular(() => this.start());
  }
  start() {
    const canvas = this.canvas().nativeElement;
    const gl = canvas.getContext('webgl');
    if (!gl) return;
    const compile = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const vertex = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragment = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uScroll = gl.getUniformLocation(program, 'uScrollProgress');
    const startedAt = performance.now();
    const render = now => {
      gl.uniform1f(uTime, (now - startedAt) / 1000);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uScroll, this.progress()?.value ?? 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    // Reduced motion: a single still frame, redrawn only when a resize clears the canvas.
    const still = this.media.reducedMotion.matches;
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = canvas.offsetWidth * ratio;
      canvas.height = canvas.offsetHeight * ratio;
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (still) render(startedAt);
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    let visible = true;
    const visibility = new IntersectionObserver(([entry]) => visible = entry.isIntersecting, {
      threshold: 0
    });
    visibility.observe(canvas);
    let frame = 0;
    const draw = now => {
      frame = requestAnimationFrame(draw);
      if (visible) render(now);
    };
    if (!still) frame = requestAnimationFrame(draw);
    this.cleanup = () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }
  ngOnDestroy() {
    this.cleanup?.();
  }
  static {
    this.ɵfac = function ShaderBackgroundComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || ShaderBackgroundComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_core_media_service__WEBPACK_IMPORTED_MODULE_2__.MediaService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: ShaderBackgroundComponent,
      selectors: [["app-shader-background"]],
      viewQuery: function ShaderBackgroundComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuerySignal"](ctx.canvas, _c0, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryAdvance"]();
        }
      },
      inputs: {
        progress: [1, "progress"]
      },
      decls: 2,
      vars: 0,
      consts: [["canvas", ""], ["aria-hidden", "true", 1, "shader"]],
      template: function ShaderBackgroundComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdomElement"](0, "canvas", 1, 0);
        }
      },
      styles: ["[_nghost-%COMP%] {\n  position: absolute;\n  inset: 0;\n}\n\n.shader[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  background: #1a1e24;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2VjdGlvbnMvaGVyby9zaGFkZXItYmFja2dyb3VuZC5jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ007RUFDRSxrQkFBQTtFQUNBLFFBQUE7QUFBUjs7QUFFTTtFQUNFLGtCQUFBO0VBQ0EsUUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsbUJBQUE7QUFDUiIsInNvdXJjZXNDb250ZW50IjpbIlxuICAgICAgOmhvc3Qge1xuICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgIGluc2V0OiAwO1xuICAgICAgfVxuICAgICAgLnNoYWRlciB7XG4gICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgICAgaW5zZXQ6IDA7XG4gICAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgICBoZWlnaHQ6IDEwMCU7XG4gICAgICAgIGJhY2tncm91bmQ6ICMxYTFlMjQ7XG4gICAgICB9XG4gICAgIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ },

/***/ 8595
/*!*********************************************************!*\
  !*** ./src/app/sections/hero/spline-scene.component.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SplineSceneComponent: () => (/* binding */ SplineSceneComponent)
/* harmony export */ });
/* harmony import */ var F_Freelancing_portfolio_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/asyncToGenerator.js */ 5386);
/* harmony import */ var F_Freelancing_portfolio_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(F_Freelancing_portfolio_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 6124);



const _c0 = ["canvas"];
function SplineSceneComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdomElement"](0, "span", 1);
  }
}
/** Lazily loads the Spline runtime (its own chunk) and renders a scene on a transparent canvas. */
class SplineSceneComponent {
  constructor(zone) {
    this.zone = zone;
    this.scene = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(/* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "scene"
    }] : /* istanbul ignore next */[]));
    this.runtimeLoaded = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "runtimeLoaded"
    }] : /* istanbul ignore next */[]));
    this.sceneLoaded = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "sceneLoaded"
    }] : /* istanbul ignore next */[]));
    this.failed = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "failed"
    }] : /* istanbul ignore next */[]));
    this.canvas = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('canvas', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "canvas"
    }] : /* istanbul ignore next */[]));
    this.destroyed = false;
  }
  ngAfterViewInit() {
    this.zone.runOutsideAngular(() => void this.load());
  }
  load() {
    var _this = this;
    return F_Freelancing_portfolio_node_modules_babel_runtime_helpers_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0___default()(function* () {
      try {
        const {
          Application
        } = yield __webpack_require__.e(/*! import() */ "node_modules_splinetool_runtime_build_runtime_js").then(() => (__webpack_require__(/*! @splinetool/runtime */ 1297)));
        if (_this.destroyed) return;
        _this.runtimeLoaded.set(true);
        _this.app = new Application(_this.canvas().nativeElement, {
          renderOnDemand: true
        });
        yield _this.app.load(_this.scene());
        if (_this.destroyed) return;
        _this.app.setBackgroundColor('transparent');
        _this.sceneLoaded.set(true);
      } catch {
        // Network or WebGL failure: drop the loading dot and leave the column empty rather than breaking the hero.
        if (!_this.destroyed) _this.failed.set(true);
      }
    })();
  }
  ngOnDestroy() {
    this.destroyed = true;
    this.app?.dispose();
  }
  static {
    this.ɵfac = function SplineSceneComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || SplineSceneComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgZone));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: SplineSceneComponent,
      selectors: [["app-spline-scene"]],
      viewQuery: function SplineSceneComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuerySignal"](ctx.canvas, _c0, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryAdvance"]();
        }
      },
      inputs: {
        scene: [1, "scene"]
      },
      decls: 4,
      vars: 3,
      consts: [["canvas", ""], [1, "fallback__dot"], [1, "host"]],
      template: function SplineSceneComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](0, SplineSceneComponent_Conditional_0_Template, 1, 0, "span", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdomElementStart"](1, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdomElement"](2, "canvas", null, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdomElementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](!ctx.runtimeLoaded() && !ctx.failed() ? 0 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("display", ctx.sceneLoaded() ? "block" : "none");
        }
      },
      styles: ["[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n\n.fallback[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 100%;\n}\n\n.fallback__dot[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n  border-radius: 9999px;\n  background: #c8602a;\n  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;\n}\n\n.host[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  overflow: hidden;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2VjdGlvbnMvaGVyby9zcGxpbmUtc2NlbmUuY29tcG9uZW50LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUNNO0VBQ0UsY0FBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0FBQVI7O0FBRU07RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0FBQ1I7O0FBQ007RUFDRSxXQUFBO0VBQ0EsWUFBQTtFQUNBLHFCQUFBO0VBQ0EsbUJBQUE7RUFDQSx5REFBQTtBQUVSOztBQUFNO0VBQ0UsV0FBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtBQUdSIiwic291cmNlc0NvbnRlbnQiOlsiXG4gICAgICA6aG9zdCB7XG4gICAgICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgaGVpZ2h0OiAxMDAlO1xuICAgICAgfVxuICAgICAgLmZhbGxiYWNrIHtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgICBoZWlnaHQ6IDEwMCU7XG4gICAgICB9XG4gICAgICAuZmFsbGJhY2tfX2RvdCB7XG4gICAgICAgIHdpZHRoOiAxMnB4O1xuICAgICAgICBoZWlnaHQ6IDEycHg7XG4gICAgICAgIGJvcmRlci1yYWRpdXM6IDk5OTlweDtcbiAgICAgICAgYmFja2dyb3VuZDogI2M4NjAyYTtcbiAgICAgICAgYW5pbWF0aW9uOiBwdWxzZSAycyBjdWJpYy1iZXppZXIoMC40LCAwLCAwLjYsIDEpIGluZmluaXRlO1xuICAgICAgfVxuICAgICAgLmhvc3Qge1xuICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgaGVpZ2h0OiAxMDAlO1xuICAgICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgfVxuICAgICJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ },

/***/ 6507
/*!*********************************************************!*\
  !*** ./src/app/sections/projects/projects.component.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProjectsComponent: () => (/* binding */ ProjectsComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 9748);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 2510);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../core/gsap */ 653);
/* harmony import */ var _core_media_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../core/media.service */ 6657);
/* harmony import */ var _core_section_observer_directive__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../core/section-observer.directive */ 6517);
/* harmony import */ var _data_portfolio_data__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../data/portfolio.data */ 3705);
/* harmony import */ var _shared_icon_icon_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../shared/icon/icon.component */ 1828);
/* harmony import */ var _shared_magnetic_directive__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../shared/magnetic.directive */ 7321);
/* harmony import */ var _shared_section_heading_section_heading_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../shared/section-heading/section-heading.component */ 7604);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 6124);











const _c0 = ["featuredWrap"];
const _c1 = ["row"];
function ProjectsComponent_Conditional_3_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainer"](0);
  }
}
function ProjectsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, ProjectsComponent_Conditional_3_ng_container_1_Template, 1, 0, "ng-container", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    const cta_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngTemplateOutlet", cta_r1);
  }
}
function ProjectsComponent_Conditional_4_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainer"](0);
  }
}
function ProjectsComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](0, ProjectsComponent_Conditional_4_ng_container_0_Template, 1, 0, "ng-container", 40);
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    const cta_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngTemplateOutlet", cta_r1);
  }
}
function ProjectsComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "a", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, "Get in touch \u2192");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
}
function ProjectsComponent_img_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "img", 42);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("src", ctx_r1.featured.image)("alt", ctx_r1.featured.title);
  }
}
function ProjectsComponent_span_37_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const tag_r3 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵstyleMap"](ctx_r1.pill(tag_r3, "18", "40"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](tag_r3.label);
  }
}
function ProjectsComponent_Conditional_50_For_2_For_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const tag_r4 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵstyleMap"](ctx_r1.pill(tag_r4, "14", "30"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](tag_r4.label);
  }
}
function ProjectsComponent_Conditional_50_For_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "img", 57);
  }
  if (rf & 2) {
    const project_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("src", project_r5.thumb);
  }
}
function ProjectsComponent_Conditional_50_For_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const project_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r1.monogram(project_r5));
  }
}
function ProjectsComponent_Conditional_50_For_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "a", 44, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](2, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div", 46)(4, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "div", 48)(7, "h3", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "p", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrepeaterCreate"](12, ProjectsComponent_Conditional_50_For_2_For_13_Template, 2, 3, "span", 52, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "div", 53)(15, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "span", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](20, ProjectsComponent_Conditional_50_For_2_Conditional_20_Template, 1, 1, "img", 57)(21, ProjectsComponent_Conditional_50_For_2_Conditional_21_Template, 2, 1, "span", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](22, "span", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](23, "span", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](24, "\u2192");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const project_r5 = ctx.$implicit;
    const ɵ$index_104_r6 = ctx.$index;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("href", project_r5.url, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵattribute"]("aria-label", "Open live project: " + project_r5.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("/", ctx_r1.index(ɵ$index_104_r6 + 2));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](project_r5.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](project_r5.summary);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrepeater"](project_r5.tags.slice(0, 3));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](project_r5.kind);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](project_r5.host);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](project_r5.thumb ? 20 : 21);
  }
}
function ProjectsComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrepeaterCreate"](1, ProjectsComponent_Conditional_50_For_2_Template, 25, 8, "a", 44, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrepeater"](ctx_r1.projects);
  }
}
function ProjectsComponent_Conditional_51_For_2_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "img", 57);
  }
  if (rf & 2) {
    const project_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("src", project_r7.thumb);
  }
}
function ProjectsComponent_Conditional_51_For_2_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const project_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r1.monogram(project_r7));
  }
}
function ProjectsComponent_Conditional_51_For_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "a", 62, 2)(2, "div", 63)(3, "span", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "div", 65)(6, "div", 66)(7, "h3", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "p", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "div", 69)(12, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](14, "span", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "span", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](16, "view \u2192");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "div", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](18, ProjectsComponent_Conditional_51_For_2_Conditional_18_Template, 1, 1, "img", 57)(19, ProjectsComponent_Conditional_51_For_2_Conditional_19_Template, 2, 1, "span", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const project_r7 = ctx.$implicit;
    const ɵ$index_153_r8 = ctx.$index;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("href", project_r7.url, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵattribute"]("aria-label", "Open live project: " + project_r7.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("/", ctx_r1.index(ɵ$index_153_r8 + 2));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](project_r7.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](project_r7.summary);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](project_r7.kind);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](project_r7.thumb ? 18 : 19);
  }
}
function ProjectsComponent_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrepeaterCreate"](1, ProjectsComponent_Conditional_51_For_2_Template, 20, 7, "a", 62, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrepeater"](ctx_r1.projects);
  }
}
class ProjectsComponent {
  constructor(zone, cdr, media) {
    this.zone = zone;
    this.cdr = cdr;
    this.media = media;
    this.featured = _data_portfolio_data__WEBPACK_IMPORTED_MODULE_7__.FEATURED_PROJECT;
    this.projects = _data_portfolio_data__WEBPACK_IMPORTED_MODULE_7__.PROJECTS;
    this.headingLines = ['Selected', 'Projects'];
    this.hoverNone = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "hoverNone"
    }] : /* istanbul ignore next */[]));
    this.isDesktop = false;
    this.featuredWrap = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('featuredWrap', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "featuredWrap"
    }] : /* istanbul ignore next */[]));
    this.rowEls = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChildren)('row', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "rowEls"
    }] : /* istanbul ignore next */[]));
    this.subscriptions = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subscription();
    this.isDesktop = media.desktop.matches;
    // Like the reference, the magnetic wrapper only exists on hover-capable devices.
    this.hoverNone.set(media.hoverNone.matches);
  }
  index(n) {
    return String(n).padStart(2, '0');
  }
  monogram(project) {
    return project.title.split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
  }
  /** Tag pill colours: the colour itself plus two hex-alpha tints. */
  pill(tag, background, border) {
    return {
      color: tag.color,
      background: tag.color + background,
      'border-color': tag.color + border
    };
  }
  ngAfterViewInit() {
    const reducedMotion = this.media.reducedMotion.matches;
    const featured = this.featuredWrap().nativeElement;
    if (reducedMotion) {
      _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.set(featured, {
        opacity: 1,
        y: 0
      });
    } else {
      this.zone.runOutsideAngular(() => {
        this.ctx = _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.context(() => {
          _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.fromTo(featured, {
            y: 32,
            opacity: 0
          }, {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: featured,
              start: 'top 82%',
              once: true
            }
          });
        });
      });
    }
    this.animateRows(reducedMotion);
    this.subscriptions.add(this.media.desktop.changes.subscribe(desktop => {
      if (desktop === this.isDesktop) return;
      this.isDesktop = desktop;
      this.cdr.markForCheck();
    }));
  }
  animateRows(reducedMotion) {
    this.rowsCtx?.revert();
    const rows = this.rowEls().map(ref => ref.nativeElement);
    if (reducedMotion) {
      _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.set(rows, {
        opacity: 1,
        y: 0
      });
      return;
    }
    this.zone.runOutsideAngular(() => {
      this.rowsCtx = _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.context(() => {
        rows.forEach(row => _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.fromTo(row, {
          y: 24,
          opacity: 0
        }, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 88%',
            once: true
          }
        }));
      });
      _core_gsap__WEBPACK_IMPORTED_MODULE_4__.ScrollTrigger.refresh();
    });
  }
  ngOnDestroy() {
    this.subscriptions.unsubscribe();
    this.ctx?.revert();
    this.rowsCtx?.revert();
  }
  static {
    this.ɵfac = function ProjectsComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || ProjectsComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_media_service__WEBPACK_IMPORTED_MODULE_5__.MediaService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
      type: ProjectsComponent,
      selectors: [["app-projects"]],
      viewQuery: function ProjectsComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuerySignal"](ctx.featuredWrap, _c0, 5)(ctx.rowEls, _c1, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryAdvance"](2);
        }
      },
      decls: 57,
      vars: 13,
      consts: [["cta", ""], ["featuredWrap", ""], ["row", ""], ["id", "projects", "aria-label", "Projects \u2014 The Work", "appSection", "projects", 1, "container-site", "section-pad", "projects", 3, "sectionThreshold"], [1, "projects__header"], ["kicker", "04 \u00B7 The Work", 3, "lines"], ["appMagnetic", "", 1, "projects__magnetic"], [1, "projects__intro"], [1, "projects__featured"], ["target", "_blank", "rel", "noopener noreferrer", 1, "card", 3, "href"], [1, "card__media"], ["class", "card__image", "width", "1280", "height", "800", "loading", "lazy", "decoding", "async", 3, "src", "alt", 4, "ngIf"], [1, "card__play"], [1, "card__bubble"], ["name", "arrow-up-right"], ["aria-hidden", "true", 1, "card__fade", "card__fade--side"], ["aria-hidden", "true", 1, "card__fade", "card__fade--bottom"], [1, "card__body"], ["aria-hidden", "true", 1, "card__corner"], [1, "card__top"], [1, "card__meta"], [1, "card__badge"], [1, "card__kind"], [1, "card__sep"], [1, "card__title"], [1, "card__desc"], [1, "card__bottom"], [1, "card__tags"], ["class", "pill", 3, "style", 4, "ngFor", "ngForOf"], [1, "card__footer"], [1, "card__cta"], ["aria-hidden", "true", 1, "card__arrow"], [1, "divider"], [1, "divider__label"], ["aria-hidden", "true", 1, "divider__line"], [1, "divider__count"], [1, "rows"], [1, "projects__more"], ["href", "#contact", 1, "more"], ["aria-hidden", "true", 1, "more__line"], [4, "ngTemplateOutlet"], ["href", "#contact", 1, "btn", "btn--outline", "projects__cta"], ["width", "1280", "height", "800", "loading", "lazy", "decoding", "async", 1, "card__image", 3, "src", "alt"], [1, "pill"], ["target", "_blank", "rel", "noopener noreferrer", 1, "row", 3, "href"], ["aria-hidden", "true", 1, "row__line"], [1, "row__inner"], [1, "row__num"], [1, "row__text"], [1, "row__title"], [1, "row__summary"], [1, "row__tags"], [1, "pill", "pill--quiet", 3, "style"], [1, "row__meta"], [1, "row__kind"], [1, "row__host"], ["aria-hidden", "true", 1, "row__thumb"], ["alt", "", "width", "240", "height", "150", "loading", "lazy", "decoding", "async", 3, "src"], [1, "monogram", "monogram--small"], [1, "row__thumb-shade"], ["aria-hidden", "true", 1, "row__arrow"], [1, "pill", "pill--quiet"], ["target", "_blank", "rel", "noopener noreferrer", 1, "mrow", 3, "href"], [1, "mrow__inner"], [1, "mrow__num"], [1, "mrow__body"], [1, "mrow__text"], [1, "mrow__title"], [1, "mrow__summary"], [1, "mrow__meta"], [1, "mrow__dot"], [1, "mrow__view"], [1, "mrow__thumb"], [1, "monogram"]],
      template: function ProjectsComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "section", 3)(1, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](2, "app-section-heading", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](3, ProjectsComponent_Conditional_3_Template, 2, 1, "div", 6)(4, ProjectsComponent_Conditional_4_Template, 1, 1, "ng-container");
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](5, ProjectsComponent_ng_template_5_Template, 2, 0, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "p", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8, " A selection of live projects that shaped my craft \u2014 from Angular dashboards and Firebase apps to responsive websites for clients. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 8, 1)(11, "a", 9)(12, "div", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](13, ProjectsComponent_img_13_Template, 1, 2, "img", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "div", 12)(15, "div", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](16, "app-icon", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](17, "div", 15)(18, "div", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "div", 17)(20, "span", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](21, "/01 \u00B7 Featured");
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](22, "div", 19)(23, "div", 20)(24, "span", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](25, "Featured");
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](26, "span", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](27);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](28, "span", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](29, "\u00B7");
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](30);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](31, "h3", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](32);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](33, "p", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](34);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](35, "div", 26)(36, "div", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](37, ProjectsComponent_span_37_Template, 2, 3, "span", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](38, "div", 29)(39, "span", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](40, "live project");
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](41, "span", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](42, "\u2192");
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](43, "div")(44, "div", 32)(45, "span", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](46, "Also \u00B7 in \u00B7 the \u00B7 work");
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](47, "span", 34);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](48, "span", 35);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](49);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](50, ProjectsComponent_Conditional_50_Template, 3, 0, "div", 36)(51, ProjectsComponent_Conditional_51_Template, 3, 0, "div", 36);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](52, "div", 37)(53, "a", 38);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](54, "span", 39);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](55, " want to see more? ask. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](56, "span", 39);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("sectionThreshold", 0.2);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("lines", ctx.headingLines);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](!ctx.hoverNone() ? 3 : 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("href", ctx.featured.url, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵsanitizeUrl"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵattribute"]("aria-label", "Open live project: " + ctx.featured.title);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx.featured.image);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](14);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx.featured.kind);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx.featured.host);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx.featured.title);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx.featured.description);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx.featured.tags.slice(0, 4));
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("", ctx.index(ctx.projects.length), " entries");
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](ctx.isDesktop ? 50 : 51);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgTemplateOutlet, _shared_icon_icon_component__WEBPACK_IMPORTED_MODULE_8__.IconComponent, _shared_magnetic_directive__WEBPACK_IMPORTED_MODULE_9__.MagneticDirective, _shared_section_heading_section_heading_component__WEBPACK_IMPORTED_MODULE_10__.SectionHeadingComponent, _core_section_observer_directive__WEBPACK_IMPORTED_MODULE_6__.SectionObserverDirective],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n.projects__header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n  margin-bottom: 32px;\n}\n@media (min-width: 48rem) {\n  .projects__header[_ngcontent-%COMP%] {\n    flex-direction: row;\n    align-items: flex-end;\n    justify-content: space-between;\n    gap: 32px;\n    margin-bottom: 48px;\n  }\n}\n.projects__magnetic[_ngcontent-%COMP%] {\n  display: inline-block;\n}\n.projects__cta[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.projects__intro[_ngcontent-%COMP%] {\n  max-width: 576px;\n  margin-bottom: 48px;\n  line-height: 1.625;\n  color: var(--%NS%muted-foreground);\n}\n@media (min-width: 48rem) {\n  .projects__intro[_ngcontent-%COMP%] {\n    margin-bottom: 80px;\n  }\n}\n.projects__featured[_ngcontent-%COMP%] {\n  margin-bottom: 64px;\n}\n@media (min-width: 48rem) {\n  .projects__featured[_ngcontent-%COMP%] {\n    margin-bottom: 96px;\n  }\n}\n.projects__more[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-top: 56px;\n}\n@media (min-width: 48rem) {\n  .projects__more[_ngcontent-%COMP%] {\n    margin-top: 80px;\n  }\n}\n\n.pill[_ngcontent-%COMP%] {\n  padding: 2px 8px;\n  border: 1px solid;\n  border-radius: 9999px;\n  font-family: var(--%NS%font-mono);\n  font-size: 0.6rem;\n  line-height: 1.6;\n  font-weight: 600;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n.pill--quiet[_ngcontent-%COMP%] {\n  transition: color, background-color, border-color;\n  transition-duration: 0.3s;\n  transition-timing-function: var(--%NS%ease-default);\n}\n\n.monogram[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 100%;\n  background: var(--%NS%card);\n  font-family: var(--%NS%font-display);\n  font-size: 28px;\n  font-weight: 700;\n  color: var(--%NS%terracotta);\n  -webkit-user-select: none;\n          user-select: none;\n}\n.monogram--small[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n\n.card[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: 1fr;\n  overflow: hidden;\n  border: 1px solid rgba(200, 96, 42, 0.4);\n  border-radius: var(--%NS%radius-2xl);\n  background: var(--%NS%card);\n  transition-property: border-color, transform, box-shadow;\n  transition-duration: 0.5s;\n  transition-timing-function: var(--%NS%ease-signature);\n}\n@media (min-width: 48rem) {\n  .card[_ngcontent-%COMP%] {\n    grid-template-columns: 1.15fr 1fr;\n    min-height: 440px;\n  }\n}\n@media (min-width: 64rem) {\n  .card[_ngcontent-%COMP%] {\n    min-height: 520px;\n  }\n}\n@media (hover: hover) {\n  .card[_ngcontent-%COMP%]:hover {\n    border-color: var(--%NS%terracotta);\n    translate: 0 -4px;\n    box-shadow: 0 30px 60px -30px rgba(200, 96, 42, 0.35);\n  }\n}\n.card__media[_ngcontent-%COMP%] {\n  position: relative;\n  aspect-ratio: 16/10;\n  overflow: hidden;\n  background: var(--%NS%card);\n}\n@media (min-width: 48rem) {\n  .card__media[_ngcontent-%COMP%] {\n    aspect-ratio: auto;\n    height: 100%;\n  }\n}\n.card__image[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: top left;\n  transition: transform 0.7s var(--%NS%ease-signature);\n}\n.card__play[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  pointer-events: none;\n}\n.card__bubble[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background: rgba(200, 96, 42, 0.85);\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n  color: #fff;\n  opacity: 0;\n  translate: 0 4px;\n  scale: 0.9;\n  transition: all 0.5s var(--%NS%ease-out);\n  --%NS%icon-size: 20px;\n}\n.card__fade[_ngcontent-%COMP%] {\n  position: absolute;\n  pointer-events: none;\n}\n.card__fade--side[_ngcontent-%COMP%] {\n  top: 0;\n  right: 0;\n  bottom: 0;\n  display: none;\n  width: 80px;\n  background: linear-gradient(to right, transparent, var(--%NS%card) 90%);\n}\n@media (min-width: 48rem) {\n  .card__fade--side[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n.card__fade--bottom[_ngcontent-%COMP%] {\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 80px;\n  background: linear-gradient(to bottom, transparent, var(--%NS%card));\n}\n@media (min-width: 48rem) {\n  .card__fade--bottom[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.card__body[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 24px;\n  padding: 24px;\n}\n@media (min-width: 48rem) {\n  .card__body[_ngcontent-%COMP%] {\n    gap: 32px;\n    padding: 32px;\n  }\n}\n@media (min-width: 64rem) {\n  .card__body[_ngcontent-%COMP%] {\n    padding: 40px;\n  }\n}\n.card__corner[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 20px;\n  right: 20px;\n  display: none;\n  font-family: var(--%NS%font-mono);\n  font-size: 10px;\n  line-height: 16px;\n  letter-spacing: 0.2em;\n  text-transform: uppercase;\n  color: var(--%NS%muted-foreground);\n}\n@media (min-width: 48rem) {\n  .card__corner[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n.card__top[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n@media (min-width: 48rem) {\n  .card__top[_ngcontent-%COMP%] {\n    gap: 16px;\n  }\n}\n.card__meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.card__badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  height: 20px;\n  padding: 2px 8px;\n  border: 1px solid rgba(200, 96, 42, 0.4);\n  border-radius: 32px;\n  font-size: 10px;\n  line-height: 16px;\n  font-weight: 500;\n  white-space: nowrap;\n  color: var(--%NS%terracotta-text-raised);\n}\n@media (min-width: 48rem) {\n  .card__badge[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.card__kind[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 12px;\n  line-height: 16px;\n  font-variant-numeric: tabular-nums;\n  color: var(--%NS%muted-foreground);\n}\n.card__sep[_ngcontent-%COMP%] {\n  margin: 0 8px;\n  color: rgba(168, 159, 144, 0.5);\n}\n.card__title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 30px;\n  line-height: 1.05;\n  font-weight: 700;\n  letter-spacing: -0.025em;\n  color: var(--%NS%foreground);\n}\n@media (min-width: 48rem) {\n  .card__title[_ngcontent-%COMP%] {\n    font-size: 36px;\n  }\n}\n@media (min-width: 64rem) {\n  .card__title[_ngcontent-%COMP%] {\n    font-size: 2.75rem;\n  }\n}\n.card__desc[_ngcontent-%COMP%] {\n  max-width: 448px;\n  font-size: 0.95rem;\n  line-height: 1.625;\n  color: var(--%NS%muted-foreground);\n  display: -webkit-box;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 3;\n  overflow: hidden;\n}\n@media (min-width: 48rem) {\n  .card__desc[_ngcontent-%COMP%] {\n    font-size: 16px;\n    -webkit-line-clamp: 4;\n  }\n}\n.card__bottom[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.card__tags[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.card__footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding-top: 16px;\n  border-top: 1px solid rgba(58, 69, 85, 0.6);\n}\n.card__cta[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 12px;\n  line-height: 16px;\n  letter-spacing: 0.2em;\n  text-transform: uppercase;\n  color: var(--%NS%terracotta-text-raised);\n  transition: letter-spacing 0.5s var(--%NS%ease-default);\n}\n.card__arrow[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  border: 1px solid rgba(200, 96, 42, 0.4);\n  border-radius: 50%;\n  font-size: 14px;\n  line-height: 20px;\n  color: var(--%NS%terracotta);\n  transition-property: transform, background-color;\n  transition-duration: 0.5s;\n  transition-timing-function: var(--%NS%ease-signature);\n}\n@media (hover: hover) {\n  .card[_ngcontent-%COMP%]:hover   .card__image[_ngcontent-%COMP%] {\n    transform: scale(1.03);\n  }\n  .card[_ngcontent-%COMP%]:hover   .card__bubble[_ngcontent-%COMP%] {\n    opacity: 1;\n    translate: 0 0;\n    scale: 1;\n  }\n  .card[_ngcontent-%COMP%]:hover   .card__cta[_ngcontent-%COMP%] {\n    letter-spacing: 0.25em;\n  }\n  .card[_ngcontent-%COMP%]:hover   .card__arrow[_ngcontent-%COMP%] {\n    rotate: -45deg;\n    background: rgba(200, 96, 42, 0.15);\n  }\n}\n\n.divider[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  height: 16px;\n  margin-bottom: 8px;\n}\n@media (min-width: 48rem) {\n  .divider[_ngcontent-%COMP%] {\n    margin-bottom: 16px;\n  }\n}\n.divider__label[_ngcontent-%COMP%], .divider__count[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 10px;\n  line-height: 16px;\n  color: var(--%NS%muted-foreground);\n}\n.divider__label[_ngcontent-%COMP%] {\n  letter-spacing: 0.3em;\n  text-transform: uppercase;\n}\n.divider__line[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 1px;\n  background: var(--%NS%border);\n}\n.divider__count[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n}\n\n.rows[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n\n.row[_ngcontent-%COMP%] {\n  position: relative;\n  display: block;\n  border-top: 1px solid var(--%NS%border);\n}\n.row[_ngcontent-%COMP%]:last-child {\n  border-bottom: 1px solid var(--%NS%border);\n}\n.row__line[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 1px;\n  background: var(--%NS%terracotta);\n  transform-origin: left;\n  scale: 0 1;\n  pointer-events: none;\n  transition: scale 0.5s var(--%NS%ease-signature);\n}\n.row__inner[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  padding: 32px 12px;\n  transition: background-color 0.5s var(--%NS%ease-signature);\n}\n@media (min-width: 64rem) {\n  .row__inner[_ngcontent-%COMP%] {\n    gap: 32px;\n    padding: 40px 12px;\n  }\n}\n.row__num[_ngcontent-%COMP%] {\n  flex: none;\n  align-self: flex-start;\n  width: 40px;\n  padding-top: 8px;\n  font-family: var(--%NS%font-mono);\n  font-size: 11px;\n  line-height: 1.6;\n  letter-spacing: 0.2em;\n  color: var(--%NS%muted-foreground);\n  transition: color 0.3s var(--%NS%ease-default);\n}\n@media (min-width: 64rem) {\n  .row__num[_ngcontent-%COMP%] {\n    width: 56px;\n  }\n}\n.row__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  transition: translate 0.5s var(--%NS%ease-signature);\n}\n.row__title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 36px;\n  line-height: 1.02;\n  font-weight: 700;\n  letter-spacing: -0.025em;\n  color: var(--%NS%foreground);\n}\n@media (min-width: 64rem) {\n  .row__title[_ngcontent-%COMP%] {\n    font-size: 3.25rem;\n  }\n}\n.row__summary[_ngcontent-%COMP%] {\n  max-width: 576px;\n  margin-top: 8px;\n  font-size: 0.95rem;\n  line-height: 1.4286;\n  color: var(--%NS%muted-foreground);\n  display: -webkit-box;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 1;\n  overflow: hidden;\n}\n.row__tags[_ngcontent-%COMP%] {\n  display: none;\n}\n@media (min-width: 64rem) {\n  .row__tags[_ngcontent-%COMP%] {\n    display: flex;\n    flex: none;\n    flex-wrap: wrap;\n    align-items: center;\n    justify-content: flex-end;\n    gap: 6px;\n    max-width: 220px;\n  }\n}\n.row__meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex: none;\n  flex-direction: column;\n  align-items: flex-end;\n  min-width: 56px;\n  text-align: right;\n}\n.row__kind[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 12px;\n  line-height: 16px;\n  font-variant-numeric: tabular-nums;\n  color: var(--%NS%foreground);\n}\n.row__host[_ngcontent-%COMP%] {\n  margin-top: 4px;\n  font-family: var(--%NS%font-mono);\n  font-size: 10px;\n  line-height: 1.6;\n  letter-spacing: 0.15em;\n  text-transform: uppercase;\n  white-space: nowrap;\n  color: var(--%NS%muted-foreground);\n}\n.row__thumb[_ngcontent-%COMP%] {\n  position: relative;\n  display: none;\n  flex: none;\n  width: 120px;\n  height: 72px;\n  overflow: hidden;\n  border-radius: 6px;\n  box-shadow: 0 0 0 1px rgba(200, 96, 42, 0.25);\n  pointer-events: none;\n  opacity: 0;\n  translate: 12px 0;\n  scale: 0.95;\n  transition-property: opacity, transform;\n  transition-duration: 0.5s;\n  transition-timing-function: var(--%NS%ease-signature);\n}\n@media (min-width: 80rem) {\n  .row__thumb[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n.row__thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: top left;\n}\n.row__thumb-shade[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(to top right, rgba(26, 30, 36, 0.4), transparent, transparent);\n}\n.row__arrow[_ngcontent-%COMP%] {\n  display: flex;\n  flex: none;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  border: 1px solid var(--%NS%border);\n  border-radius: 50%;\n  font-size: 14px;\n  color: var(--%NS%muted-foreground);\n  transition-property: border-color, color, transform, background-color;\n  transition-duration: 0.5s;\n  transition-timing-function: var(--%NS%ease-signature);\n}\n@media (hover: hover) {\n  .row[_ngcontent-%COMP%]:hover   .row__line[_ngcontent-%COMP%] {\n    scale: 1 1;\n  }\n  .row[_ngcontent-%COMP%]:hover   .row__inner[_ngcontent-%COMP%] {\n    background: rgba(42, 50, 64, 0.25);\n  }\n  .row[_ngcontent-%COMP%]:hover   .row__num[_ngcontent-%COMP%] {\n    color: var(--%NS%terracotta-text);\n  }\n  .row[_ngcontent-%COMP%]:hover   .row__text[_ngcontent-%COMP%] {\n    translate: 8px 0;\n  }\n  .row[_ngcontent-%COMP%]:hover   .row__thumb[_ngcontent-%COMP%] {\n    opacity: 1;\n    translate: 0 0;\n    scale: 1;\n  }\n  .row[_ngcontent-%COMP%]:hover   .row__arrow[_ngcontent-%COMP%] {\n    border-color: var(--%NS%terracotta);\n    color: var(--%NS%terracotta);\n    background: rgba(200, 96, 42, 0.1);\n    rotate: -45deg;\n  }\n}\n\n.mrow[_ngcontent-%COMP%] {\n  display: block;\n  padding: 24px 0;\n  border-top: 1px solid var(--%NS%border);\n}\n.mrow[_ngcontent-%COMP%]:last-child {\n  border-bottom: 1px solid var(--%NS%border);\n}\n.mrow__inner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n}\n.mrow__num[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  padding-top: 8px;\n  font-family: var(--%NS%font-mono);\n  font-size: 10px;\n  line-height: 16px;\n  letter-spacing: 0.2em;\n  color: var(--%NS%terracotta-text);\n}\n.mrow__body[_ngcontent-%COMP%] {\n  display: flex;\n  flex: 1;\n  gap: 16px;\n  min-width: 0;\n}\n.mrow__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.mrow__title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 24px;\n  line-height: 1.1;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n  color: var(--%NS%foreground);\n}\n.mrow__summary[_ngcontent-%COMP%] {\n  margin-top: 6px;\n  font-size: 14px;\n  line-height: 20px;\n  color: var(--%NS%muted-foreground);\n  display: -webkit-box;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n  overflow: hidden;\n}\n.mrow__meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 12px;\n  font-family: var(--%NS%font-mono);\n  font-size: 10px;\n  line-height: 16px;\n  font-variant-numeric: tabular-nums;\n  color: var(--%NS%muted-foreground);\n}\n.mrow__dot[_ngcontent-%COMP%] {\n  width: 4px;\n  height: 4px;\n  border-radius: 50%;\n  background: rgba(168, 159, 144, 0.4);\n}\n.mrow__view[_ngcontent-%COMP%] {\n  letter-spacing: 0.15em;\n  text-transform: uppercase;\n  color: var(--%NS%terracotta-text);\n}\n.mrow__thumb[_ngcontent-%COMP%] {\n  position: relative;\n  flex-shrink: 0;\n  width: 96px;\n  height: 96px;\n  overflow: hidden;\n  border-radius: var(--%NS%radius-md);\n  box-shadow: 0 0 0 1px var(--%NS%border);\n}\n.mrow__thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: top left;\n}\n\n.more[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 16px;\n  font-family: var(--%NS%font-mono);\n  font-size: 10px;\n  line-height: 16px;\n  letter-spacing: 0.25em;\n  text-transform: uppercase;\n  color: var(--%NS%muted-foreground);\n  transition: color 0.3s var(--%NS%ease-default);\n}\n.more__line[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 1px;\n  background: currentColor;\n  opacity: 0.4;\n  transition-property: width, opacity;\n  transition-duration: 0.5s;\n  transition-timing-function: var(--%NS%ease-default);\n}\n@media (hover: hover) {\n  .more[_ngcontent-%COMP%]:hover {\n    color: var(--%NS%terracotta-text);\n  }\n  .more[_ngcontent-%COMP%]:hover   .more__line[_ngcontent-%COMP%] {\n    width: 64px;\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2VjdGlvbnMvcHJvamVjdHMvcHJvamVjdHMuY29tcG9uZW50LnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvc3R5bGVzL19taXhpbnMuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFNQTtFQUNFLGNBQUE7QUFMRjs7QUFTRTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLFNBQUE7RUFDQSxtQkFBQTtBQU5KO0FDRUU7RURBQTtJQU9JLG1CQUFBO0lBQ0EscUJBQUE7SUFDQSw4QkFBQTtJQUNBLFNBQUE7SUFDQSxtQkFBQTtFQUxKO0FBQ0Y7QUFRRTtFQUNFLHFCQUFBO0FBTko7QUFTRTtFQUNFLG1CQUFBO0FBUEo7QUFVRTtFQUNFLGdCQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLDhCQUFBO0FBUko7QUNuQkU7RUR1QkE7SUFPSSxtQkFBQTtFQVBKO0FBQ0Y7QUFVRTtFQUNFLG1CQUFBO0FBUko7QUMzQkU7RURrQ0E7SUFJSSxtQkFBQTtFQVBKO0FBQ0Y7QUFVRTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsZ0JBQUE7QUFSSjtBQ3RDRTtFRDBDQTtJQU9JLGdCQUFBO0VBUEo7QUFDRjs7QUFXQTtFQUNFLGdCQUFBO0VBQ0EsaUJBQUE7RUFDQSxxQkFBQTtFQUNBLDZCQUFBO0VBQ0EsaUJBQUE7RUFDQSxnQkFBQTtFQUNBLGdCQUFBO0VBQ0Esc0JBQUE7RUFDQSx5QkFBQTtBQVJGO0FBVUU7RUFDRSxpREFBQTtFQUNBLHlCQUFBO0VBQ0EsK0NBQUE7QUFSSjs7QUFZQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSx1QkFBQTtFQUNBLGdDQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0Esd0JBQUE7RUFDQSx5QkFBQTtVQUFBLGlCQUFBO0FBVEY7QUFXRTtFQUNFLGVBQUE7QUFUSjs7QUFlQTtFQUNFLGtCQUFBO0VBQ0EsYUFBQTtFQUNBLDBCQUFBO0VBQ0EsZ0JBQUE7RUFDQSx3Q0FBQTtFQUNBLGdDQUFBO0VBQ0EsdUJBQUE7RUFDQSx3REFBQTtFQUNBLHlCQUFBO0VBQ0EsaURBQUE7QUFaRjtBQzFGRTtFRDRGRjtJQWFJLGlDQUFBO0lBQ0EsaUJBQUE7RUFYRjtBQUNGO0FDaEdFO0VENEZGO0lBa0JJLGlCQUFBO0VBVkY7QUFDRjtBQzlGRTtFQU9FO0lEb0dBLCtCQUFBO0lBQ0EsaUJBQUE7SUFDQSxxREFBQTtFQVRGO0FBQ0Y7QUFXRTtFQUNFLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSxnQkFBQTtFQUNBLHVCQUFBO0FBVEo7QUNsSEU7RUR1SEE7SUFPSSxrQkFBQTtJQUNBLFlBQUE7RUFSSjtBQUNGO0FBV0U7RUFDRSxrQkFBQTtFQUNBLFFBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGlCQUFBO0VBQ0EseUJBQUE7RUFDQSxnREFBQTtBQVRKO0FBWUU7RUFDRSxrQkFBQTtFQUNBLFFBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtFQUNBLG9CQUFBO0FBVko7QUFhRTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLG1DQUFBO0VBQ0Esa0NBQUE7RUFDQSwwQkFBQTtFQUNBLFdBQUE7RUFDQSxVQUFBO0VBQ0EsZ0JBQUE7RUFDQSxVQUFBO0VBQ0Esb0NBQUE7RUFDQSxpQkFBQTtBQVhKO0FBY0U7RUFDRSxrQkFBQTtFQUNBLG9CQUFBO0FBWko7QUFjSTtFQUNFLE1BQUE7RUFDQSxRQUFBO0VBQ0EsU0FBQTtFQUNBLGFBQUE7RUFDQSxXQUFBO0VBQ0EsbUVBQUE7QUFaTjtBQ3RLRTtFRDRLRTtJQVNJLGNBQUE7RUFYTjtBQUNGO0FBY0k7RUFDRSxPQUFBO0VBQ0EsUUFBQTtFQUNBLFNBQUE7RUFDQSxZQUFBO0VBQ0EsZ0VBQUE7QUFaTjtBQ2xMRTtFRHlMRTtJQVFJLGFBQUE7RUFYTjtBQUNGO0FBZUU7RUFDRSxrQkFBQTtFQUNBLGFBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsU0FBQTtFQUNBLGFBQUE7QUFiSjtBQy9MRTtFRHNNQTtJQVNJLFNBQUE7SUFDQSxhQUFBO0VBWko7QUFDRjtBQ3JNRTtFRHNNQTtJQWNJLGFBQUE7RUFYSjtBQUNGO0FBY0U7RUFDRSxrQkFBQTtFQUNBLFNBQUE7RUFDQSxXQUFBO0VBQ0EsYUFBQTtFQUNBLDZCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0EscUJBQUE7RUFDQSx5QkFBQTtFQUNBLDhCQUFBO0FBWko7QUN0TkU7RUR3TkE7SUFhSSxjQUFBO0VBWEo7QUFDRjtBQWNFO0VBQ0UsYUFBQTtFQUNBLHNCQUFBO0VBQ0EsU0FBQTtBQVpKO0FDaE9FO0VEeU9BO0lBTUksU0FBQTtFQVhKO0FBQ0Y7QUFjRTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7QUFaSjtBQWVFO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtFQUNBLHdDQUFBO0VBQ0EsbUJBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxnQkFBQTtFQUNBLG1CQUFBO0VBQ0Esb0NBQUE7QUFiSjtBQ3ZQRTtFRHlQQTtJQWNJLGFBQUE7RUFaSjtBQUNGO0FBZUU7RUFDRSw2QkFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLGtDQUFBO0VBQ0EsOEJBQUE7QUFiSjtBQWdCRTtFQUNFLGFBQUE7RUFDQSwrQkFBQTtBQWRKO0FBaUJFO0VBQ0UsZ0NBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxnQkFBQTtFQUNBLHdCQUFBO0VBQ0Esd0JBQUE7QUFmSjtBQy9RRTtFRHdSQTtJQVNJLGVBQUE7RUFkSjtBQUNGO0FDcFJFO0VEd1JBO0lBYUksa0JBQUE7RUFiSjtBQUNGO0FBZ0JFO0VBQ0UsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLGtCQUFBO0VBQ0EsOEJBQUE7RUN4UkYsb0JBQUE7RUFDQSw0QkFBQTtFQUNBLHFCRHVSc0I7RUN0UnRCLGdCQUFBO0FEMlFGO0FDblNFO0VEeVNBO0lBUUksZUFBQTtJQUNBLHFCQUFBO0VBVko7QUFDRjtBQWFFO0VBQ0UsYUFBQTtFQUNBLHNCQUFBO0VBQ0EsU0FBQTtBQVhKO0FBY0U7RUFDRSxhQUFBO0VBQ0EsZUFBQTtFQUNBLFFBQUE7QUFaSjtBQWVFO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsOEJBQUE7RUFDQSxpQkFBQTtFQUNBLDJDQUFBO0FBYko7QUFnQkU7RUFDRSw2QkFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLHFCQUFBO0VBQ0EseUJBQUE7RUFDQSxvQ0FBQTtFQUNBLG1EQUFBO0FBZEo7QUFpQkU7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0Esd0NBQUE7RUFDQSxrQkFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLHdCQUFBO0VBQ0EsZ0RBQUE7RUFDQSx5QkFBQTtFQUNBLGlEQUFBO0FBZko7QUMzVUU7RUQ4VkU7SUFDRSxzQkFBQTtFQWhCSjtFQW1CRTtJQUNFLFVBQUE7SUFDQSxjQUFBO0lBQ0EsUUFBQTtFQWpCSjtFQW9CRTtJQUNFLHNCQUFBO0VBbEJKO0VBcUJFO0lBQ0UsY0FBQTtJQUNBLG1DQUFBO0VBbkJKO0FBQ0Y7O0FBeUJBO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtBQXRCRjtBQzNXRTtFRDRYRjtJQVFJLG1CQUFBO0VBckJGO0FBQ0Y7QUF1QkU7RUFFRSw2QkFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLDhCQUFBO0FBdEJKO0FBeUJFO0VBQ0UscUJBQUE7RUFDQSx5QkFBQTtBQXZCSjtBQTBCRTtFQUNFLE9BQUE7RUFDQSxXQUFBO0VBQ0EseUJBQUE7QUF4Qko7QUEyQkU7RUFDRSxrQ0FBQTtBQXpCSjs7QUE2QkE7RUFDRSxhQUFBO0VBQ0Esc0JBQUE7QUExQkY7O0FBNkJBO0VBQ0Usa0JBQUE7RUFDQSxjQUFBO0VBQ0EsbUNBQUE7QUExQkY7QUE0QkU7RUFDRSxzQ0FBQTtBQTFCSjtBQTZCRTtFQUNFLGtCQUFBO0VBQ0EsTUFBQTtFQUNBLE9BQUE7RUFDQSxRQUFBO0VBQ0EsV0FBQTtFQUNBLDZCQUFBO0VBQ0Esc0JBQUE7RUFDQSxVQUFBO0VBQ0Esb0JBQUE7RUFDQSw0Q0FBQTtBQTNCSjtBQThCRTtFQUNFLGtCQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtFQUNBLGtCQUFBO0VBQ0EsdURBQUE7QUE1Qko7QUNwYUU7RUQwYkE7SUFTSSxTQUFBO0lBQ0Esa0JBQUE7RUEzQko7QUFDRjtBQThCRTtFQUNFLFVBQUE7RUFDQSxzQkFBQTtFQUNBLFdBQUE7RUFDQSxnQkFBQTtFQUNBLDZCQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EscUJBQUE7RUFDQSw4QkFBQTtFQUNBLDBDQUFBO0FBNUJKO0FDdGJFO0VEd2NBO0lBYUksV0FBQTtFQTNCSjtBQUNGO0FBOEJFO0VBQ0UsT0FBQTtFQUNBLFlBQUE7RUFDQSxnREFBQTtBQTVCSjtBQStCRTtFQUNFLGdDQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSx3QkFBQTtFQUNBLHdCQUFBO0FBN0JKO0FDeGNFO0VEK2RBO0lBU0ksa0JBQUE7RUE1Qko7QUFDRjtBQStCRTtFQUNFLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSw4QkFBQTtFQzVkRixvQkFBQTtFQUNBLDRCQUFBO0VBQ0EscUJEMmRzQjtFQzFkdEIsZ0JBQUE7QURnY0Y7QUE2QkU7RUFDRSxhQUFBO0FBM0JKO0FDM2RFO0VEcWZBO0lBSUksYUFBQTtJQUNBLFVBQUE7SUFDQSxlQUFBO0lBQ0EsbUJBQUE7SUFDQSx5QkFBQTtJQUNBLFFBQUE7SUFDQSxnQkFBQTtFQTFCSjtBQUNGO0FBNkJFO0VBQ0UsYUFBQTtFQUNBLFVBQUE7RUFDQSxzQkFBQTtFQUNBLHFCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0FBM0JKO0FBOEJFO0VBQ0UsNkJBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQ0FBQTtFQUNBLHdCQUFBO0FBNUJKO0FBK0JFO0VBQ0UsZUFBQTtFQUNBLDZCQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0Esc0JBQUE7RUFDQSx5QkFBQTtFQUNBLG1CQUFBO0VBQ0EsOEJBQUE7QUE3Qko7QUFnQ0U7RUFDRSxrQkFBQTtFQUNBLGFBQUE7RUFDQSxVQUFBO0VBQ0EsWUFBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0EsNkNBQUE7RUFDQSxvQkFBQTtFQUNBLFVBQUE7RUFDQSxpQkFBQTtFQUNBLFdBQUE7RUFDQSx1Q0FBQTtFQUNBLHlCQUFBO0VBQ0EsaURBQUE7QUE5Qko7QUNoaEJFO0VEK2hCQTtJQWtCSSxjQUFBO0VBN0JKO0FBQ0Y7QUErQkk7RUFDRSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGlCQUFBO0VBQ0EseUJBQUE7QUE3Qk47QUFpQ0U7RUFDRSxrQkFBQTtFQUNBLFFBQUE7RUFDQSwwRkFBQTtBQS9CSjtBQWtDRTtFQUNFLGFBQUE7RUFDQSxVQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsK0JBQUE7RUFDQSxrQkFBQTtFQUNBLGVBQUE7RUFDQSw4QkFBQTtFQUNBLHFFQUFBO0VBQ0EseUJBQUE7RUFDQSxpREFBQTtBQWhDSjtBQ3hpQkU7RUQ0a0JFO0lBQ0UsVUFBQTtFQWpDSjtFQW9DRTtJQUNFLGtDQUFBO0VBbENKO0VBcUNFO0lBQ0UsNkJBQUE7RUFuQ0o7RUFzQ0U7SUFDRSxnQkFBQTtFQXBDSjtFQXVDRTtJQUNFLFVBQUE7SUFDQSxjQUFBO0lBQ0EsUUFBQTtFQXJDSjtFQXdDRTtJQUNFLCtCQUFBO0lBQ0Esd0JBQUE7SUFDQSxrQ0FBQTtJQUNBLGNBQUE7RUF0Q0o7QUFDRjs7QUEwQ0E7RUFDRSxjQUFBO0VBQ0EsZUFBQTtFQUNBLG1DQUFBO0FBdkNGO0FBeUNFO0VBQ0Usc0NBQUE7QUF2Q0o7QUEwQ0U7RUFDRSxhQUFBO0VBQ0EsdUJBQUE7RUFDQSxTQUFBO0FBeENKO0FBMkNFO0VBQ0UsY0FBQTtFQUNBLGdCQUFBO0VBQ0EsNkJBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxxQkFBQTtFQUNBLDZCQUFBO0FBekNKO0FBNENFO0VBQ0UsYUFBQTtFQUNBLE9BQUE7RUFDQSxTQUFBO0VBQ0EsWUFBQTtBQTFDSjtBQTZDRTtFQUNFLE9BQUE7RUFDQSxZQUFBO0FBM0NKO0FBOENFO0VBQ0UsZ0NBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxnQkFBQTtFQUNBLHVCQUFBO0VBQ0Esd0JBQUE7QUE1Q0o7QUErQ0U7RUFDRSxlQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0EsOEJBQUE7RUMvb0JGLG9CQUFBO0VBQ0EsNEJBQUE7RUFDQSxxQkQ4b0JzQjtFQzdvQnRCLGdCQUFBO0FEbW1CRjtBQTZDRTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7RUFDQSxnQkFBQTtFQUNBLDZCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0Esa0NBQUE7RUFDQSw4QkFBQTtBQTNDSjtBQThDRTtFQUNFLFVBQUE7RUFDQSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSxvQ0FBQTtBQTVDSjtBQStDRTtFQUNFLHNCQUFBO0VBQ0EseUJBQUE7RUFDQSw2QkFBQTtBQTdDSjtBQWdERTtFQUNFLGtCQUFBO0VBQ0EsY0FBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsZ0JBQUE7RUFDQSwrQkFBQTtFQUNBLG1DQUFBO0FBOUNKO0FBZ0RJO0VBQ0UsV0FBQTtFQUNBLFlBQUE7RUFDQSxpQkFBQTtFQUNBLHlCQUFBO0FBOUNOOztBQW1EQTtFQUNFLG9CQUFBO0VBQ0EsbUJBQUE7RUFDQSxTQUFBO0VBQ0EsNkJBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxzQkFBQTtFQUNBLHlCQUFBO0VBQ0EsOEJBQUE7RUFDQSwwQ0FBQTtBQWhERjtBQWtERTtFQUNFLFdBQUE7RUFDQSxXQUFBO0VBQ0Esd0JBQUE7RUFDQSxZQUFBO0VBQ0EsbUNBQUE7RUFDQSx5QkFBQTtFQUNBLCtDQUFBO0FBaERKO0FDL3FCRTtFRG11QkU7SUFDRSw2QkFBQTtFQWpESjtFQW9ERTtJQUNFLFdBQUE7SUFDQSxVQUFBO0VBbERKO0FBQ0YiLCJzb3VyY2VzQ29udGVudCI6WyJAdXNlICdtaXhpbnMnIGFzICo7XG5cbi8vIFNldmVyYWwgaG92ZXIgbW92ZXMgYmVsb3cgKGNhcmQgbGlmdCwgYXJyb3cgdHVybiwgdGh1bWJuYWlsIHNsaWRlKSB1c2UgdGhlIGluZGl2aWR1YWxcbi8vIHRyYW5zbGF0ZS9yb3RhdGUvc2NhbGUgcHJvcGVydGllcyBvdXRzaWRlIHRoZSB0cmFuc2l0aW9uIGxpc3QsIHNvIHRoZXkganVtcCBpbnN0YW50bHlcbi8vIHdoaWxlIGNvbG91cnMgZWFzZSDDosKAwpQgbWF0Y2hpbmcgdGhlIHJlZmVyZW5jZSdzIFRhaWx3aW5kIHY0IG91dHB1dC5cblxuOmhvc3Qge1xuICBkaXNwbGF5OiBibG9jaztcbn1cblxuLnByb2plY3RzIHtcbiAgJl9faGVhZGVyIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgZ2FwOiAyNHB4O1xuICAgIG1hcmdpbi1ib3R0b206IDMycHg7XG5cbiAgICBAaW5jbHVkZSB1cChtZCkge1xuICAgICAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgICAgIGFsaWduLWl0ZW1zOiBmbGV4LWVuZDtcbiAgICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICAgIGdhcDogMzJweDtcbiAgICAgIG1hcmdpbi1ib3R0b206IDQ4cHg7XG4gICAgfVxuICB9XG5cbiAgJl9fbWFnbmV0aWMge1xuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgfVxuXG4gICZfX2N0YSB7XG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgfVxuXG4gICZfX2ludHJvIHtcbiAgICBtYXgtd2lkdGg6IDU3NnB4O1xuICAgIG1hcmdpbi1ib3R0b206IDQ4cHg7XG4gICAgbGluZS1oZWlnaHQ6IDEuNjI1O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcblxuICAgIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgICBtYXJnaW4tYm90dG9tOiA4MHB4O1xuICAgIH1cbiAgfVxuXG4gICZfX2ZlYXR1cmVkIHtcbiAgICBtYXJnaW4tYm90dG9tOiA2NHB4O1xuXG4gICAgQGluY2x1ZGUgdXAobWQpIHtcbiAgICAgIG1hcmdpbi1ib3R0b206IDk2cHg7XG4gICAgfVxuICB9XG5cbiAgJl9fbW9yZSB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgIG1hcmdpbi10b3A6IDU2cHg7XG5cbiAgICBAaW5jbHVkZSB1cChtZCkge1xuICAgICAgbWFyZ2luLXRvcDogODBweDtcbiAgICB9XG4gIH1cbn1cblxuLnBpbGwge1xuICBwYWRkaW5nOiAycHggOHB4O1xuICBib3JkZXI6IDFweCBzb2xpZDtcbiAgYm9yZGVyLXJhZGl1czogOTk5OXB4O1xuICBmb250LWZhbWlseTogdmFyKC0tZm9udC1tb25vKTtcbiAgZm9udC1zaXplOiAwLjZyZW07XG4gIGxpbmUtaGVpZ2h0OiAxLjY7XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG4gIGxldHRlci1zcGFjaW5nOiAwLjA1ZW07XG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG5cbiAgJi0tcXVpZXQge1xuICAgIHRyYW5zaXRpb246IGNvbG9yLCBiYWNrZ3JvdW5kLWNvbG9yLCBib3JkZXItY29sb3I7XG4gICAgdHJhbnNpdGlvbi1kdXJhdGlvbjogMC4zcztcbiAgICB0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1kZWZhdWx0KTtcbiAgfVxufVxuXG4ubW9ub2dyYW0ge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgYmFja2dyb3VuZDogdmFyKC0tY2FyZCk7XG4gIGZvbnQtZmFtaWx5OiB2YXIoLS1mb250LWRpc3BsYXkpO1xuICBmb250LXNpemU6IDI4cHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGNvbG9yOiB2YXIoLS10ZXJyYWNvdHRhKTtcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XG5cbiAgJi0tc21hbGwge1xuICAgIGZvbnQtc2l6ZTogMjBweDtcbiAgfVxufVxuXG4vLyAtLS0tLS0tLS0tIEZlYXR1cmVkIGNhcmQgLS0tLS0tLS0tLVxuXG4uY2FyZCB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgZGlzcGxheTogZ3JpZDtcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjAwLCA5NiwgNDIsIDAuNCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cy0yeGwpO1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1jYXJkKTtcbiAgdHJhbnNpdGlvbi1wcm9wZXJ0eTogYm9yZGVyLWNvbG9yLCB0cmFuc2Zvcm0sIGJveC1zaGFkb3c7XG4gIHRyYW5zaXRpb24tZHVyYXRpb246IDAuNXM7XG4gIHRyYW5zaXRpb24tdGltaW5nLWZ1bmN0aW9uOiB2YXIoLS1lYXNlLXNpZ25hdHVyZSk7XG5cbiAgQGluY2x1ZGUgdXAobWQpIHtcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDEuMTVmciAxZnI7XG4gICAgbWluLWhlaWdodDogNDQwcHg7XG4gIH1cblxuICBAaW5jbHVkZSB1cChsZykge1xuICAgIG1pbi1oZWlnaHQ6IDUyMHB4O1xuICB9XG5cbiAgQGluY2x1ZGUgaG92ZXIge1xuICAgIGJvcmRlci1jb2xvcjogdmFyKC0tdGVycmFjb3R0YSk7XG4gICAgdHJhbnNsYXRlOiAwIC00cHg7XG4gICAgYm94LXNoYWRvdzogMCAzMHB4IDYwcHggLTMwcHggcmdiYSgyMDAsIDk2LCA0MiwgMC4zNSk7XG4gIH1cblxuICAmX19tZWRpYSB7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIGFzcGVjdC1yYXRpbzogMTYgLyAxMDtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWNhcmQpO1xuXG4gICAgQGluY2x1ZGUgdXAobWQpIHtcbiAgICAgIGFzcGVjdC1yYXRpbzogYXV0bztcbiAgICAgIGhlaWdodDogMTAwJTtcbiAgICB9XG4gIH1cblxuICAmX19pbWFnZSB7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIGluc2V0OiAwO1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIGhlaWdodDogMTAwJTtcbiAgICBvYmplY3QtZml0OiBjb3ZlcjtcbiAgICBvYmplY3QtcG9zaXRpb246IHRvcCBsZWZ0O1xuICAgIHRyYW5zaXRpb246IHRyYW5zZm9ybSAwLjdzIHZhcigtLWVhc2Utc2lnbmF0dXJlKTtcbiAgfVxuXG4gICZfX3BsYXkge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBpbnNldDogMDtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG4gIH1cblxuICAmX19idWJibGUge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICB3aWR0aDogNTZweDtcbiAgICBoZWlnaHQ6IDU2cHg7XG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xuICAgIGJhY2tncm91bmQ6IHJnYmEoMjAwLCA5NiwgNDIsIDAuODUpO1xuICAgIC13ZWJraXQtYmFja2Ryb3AtZmlsdGVyOiBibHVyKDhweCk7XG4gICAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDhweCk7XG4gICAgY29sb3I6ICNmZmY7XG4gICAgb3BhY2l0eTogMDtcbiAgICB0cmFuc2xhdGU6IDAgNHB4O1xuICAgIHNjYWxlOiAwLjk7XG4gICAgdHJhbnNpdGlvbjogYWxsIDAuNXMgdmFyKC0tZWFzZS1vdXQpO1xuICAgIC0taWNvbi1zaXplOiAyMHB4O1xuICB9XG5cbiAgJl9fZmFkZSB7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuXG4gICAgJi0tc2lkZSB7XG4gICAgICB0b3A6IDA7XG4gICAgICByaWdodDogMDtcbiAgICAgIGJvdHRvbTogMDtcbiAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgICB3aWR0aDogODBweDtcbiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCh0byByaWdodCwgdHJhbnNwYXJlbnQsIHZhcigtLWNhcmQpIDkwJSk7XG5cbiAgICAgIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgICAgfVxuICAgIH1cblxuICAgICYtLWJvdHRvbSB7XG4gICAgICBsZWZ0OiAwO1xuICAgICAgcmlnaHQ6IDA7XG4gICAgICBib3R0b206IDA7XG4gICAgICBoZWlnaHQ6IDgwcHg7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQodG8gYm90dG9tLCB0cmFuc3BhcmVudCwgdmFyKC0tY2FyZCkpO1xuXG4gICAgICBAaW5jbHVkZSB1cChtZCkge1xuICAgICAgICBkaXNwbGF5OiBub25lO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gICZfX2JvZHkge1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgIGdhcDogMjRweDtcbiAgICBwYWRkaW5nOiAyNHB4O1xuXG4gICAgQGluY2x1ZGUgdXAobWQpIHtcbiAgICAgIGdhcDogMzJweDtcbiAgICAgIHBhZGRpbmc6IDMycHg7XG4gICAgfVxuXG4gICAgQGluY2x1ZGUgdXAobGcpIHtcbiAgICAgIHBhZGRpbmc6IDQwcHg7XG4gICAgfVxuICB9XG5cbiAgJl9fY29ybmVyIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiAyMHB4O1xuICAgIHJpZ2h0OiAyMHB4O1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtbW9ubyk7XG4gICAgZm9udC1zaXplOiAxMHB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxNnB4O1xuICAgIGxldHRlci1zcGFjaW5nOiAwLjJlbTtcbiAgICB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlO1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcblxuICAgIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgICBkaXNwbGF5OiBibG9jaztcbiAgICB9XG4gIH1cblxuICAmX190b3Age1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBnYXA6IDEycHg7XG5cbiAgICBAaW5jbHVkZSB1cChtZCkge1xuICAgICAgZ2FwOiAxNnB4O1xuICAgIH1cbiAgfVxuXG4gICZfX21ldGEge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBnYXA6IDhweDtcbiAgfVxuXG4gICZfX2JhZGdlIHtcbiAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGhlaWdodDogMjBweDtcbiAgICBwYWRkaW5nOiAycHggOHB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjAwLCA5NiwgNDIsIDAuNCk7XG4gICAgYm9yZGVyLXJhZGl1czogMzJweDtcbiAgICBmb250LXNpemU6IDEwcHg7XG4gICAgbGluZS1oZWlnaHQ6IDE2cHg7XG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgIGNvbG9yOiB2YXIoLS10ZXJyYWNvdHRhLXRleHQtcmFpc2VkKTtcblxuICAgIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgICBkaXNwbGF5OiBub25lO1xuICAgIH1cbiAgfVxuXG4gICZfX2tpbmQge1xuICAgIGZvbnQtZmFtaWx5OiB2YXIoLS1mb250LW1vbm8pO1xuICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgICBsaW5lLWhlaWdodDogMTZweDtcbiAgICBmb250LXZhcmlhbnQtbnVtZXJpYzogdGFidWxhci1udW1zO1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgfVxuXG4gICZfX3NlcCB7XG4gICAgbWFyZ2luOiAwIDhweDtcbiAgICBjb2xvcjogcmdiYSgxNjgsIDE1OSwgMTQ0LCAwLjUpO1xuICB9XG5cbiAgJl9fdGl0bGUge1xuICAgIGZvbnQtZmFtaWx5OiB2YXIoLS1mb250LWRpc3BsYXkpO1xuICAgIGZvbnQtc2l6ZTogMzBweDtcbiAgICBsaW5lLWhlaWdodDogMS4wNTtcbiAgICBmb250LXdlaWdodDogNzAwO1xuICAgIGxldHRlci1zcGFjaW5nOiAtMC4wMjVlbTtcbiAgICBjb2xvcjogdmFyKC0tZm9yZWdyb3VuZCk7XG5cbiAgICBAaW5jbHVkZSB1cChtZCkge1xuICAgICAgZm9udC1zaXplOiAzNnB4O1xuICAgIH1cblxuICAgIEBpbmNsdWRlIHVwKGxnKSB7XG4gICAgICBmb250LXNpemU6IDIuNzVyZW07XG4gICAgfVxuICB9XG5cbiAgJl9fZGVzYyB7XG4gICAgbWF4LXdpZHRoOiA0NDhweDtcbiAgICBmb250LXNpemU6IDAuOTVyZW07XG4gICAgbGluZS1oZWlnaHQ6IDEuNjI1O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgICBAaW5jbHVkZSBsaW5lLWNsYW1wKDMpO1xuXG4gICAgQGluY2x1ZGUgdXAobWQpIHtcbiAgICAgIGZvbnQtc2l6ZTogMTZweDtcbiAgICAgIC13ZWJraXQtbGluZS1jbGFtcDogNDtcbiAgICB9XG4gIH1cblxuICAmX19ib3R0b20ge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBnYXA6IDE2cHg7XG4gIH1cblxuICAmX190YWdzIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtd3JhcDogd3JhcDtcbiAgICBnYXA6IDZweDtcbiAgfVxuXG4gICZfX2Zvb3RlciB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICBwYWRkaW5nLXRvcDogMTZweDtcbiAgICBib3JkZXItdG9wOiAxcHggc29saWQgcmdiYSg1OCwgNjksIDg1LCAwLjYpO1xuICB9XG5cbiAgJl9fY3RhIHtcbiAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1tb25vKTtcbiAgICBmb250LXNpemU6IDEycHg7XG4gICAgbGluZS1oZWlnaHQ6IDE2cHg7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuMmVtO1xuICAgIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gICAgY29sb3I6IHZhcigtLXRlcnJhY290dGEtdGV4dC1yYWlzZWQpO1xuICAgIHRyYW5zaXRpb246IGxldHRlci1zcGFjaW5nIDAuNXMgdmFyKC0tZWFzZS1kZWZhdWx0KTtcbiAgfVxuXG4gICZfX2Fycm93IHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgd2lkdGg6IDM2cHg7XG4gICAgaGVpZ2h0OiAzNnB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjAwLCA5NiwgNDIsIDAuNCk7XG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xuICAgIGZvbnQtc2l6ZTogMTRweDtcbiAgICBsaW5lLWhlaWdodDogMjBweDtcbiAgICBjb2xvcjogdmFyKC0tdGVycmFjb3R0YSk7XG4gICAgdHJhbnNpdGlvbi1wcm9wZXJ0eTogdHJhbnNmb3JtLCBiYWNrZ3JvdW5kLWNvbG9yO1xuICAgIHRyYW5zaXRpb24tZHVyYXRpb246IDAuNXM7XG4gICAgdHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb246IHZhcigtLWVhc2Utc2lnbmF0dXJlKTtcbiAgfVxuXG4gIEBpbmNsdWRlIGNhbi1ob3ZlciB7XG4gICAgJjpob3ZlciAmX19pbWFnZSB7XG4gICAgICB0cmFuc2Zvcm06IHNjYWxlKDEuMDMpO1xuICAgIH1cblxuICAgICY6aG92ZXIgJl9fYnViYmxlIHtcbiAgICAgIG9wYWNpdHk6IDE7XG4gICAgICB0cmFuc2xhdGU6IDAgMDtcbiAgICAgIHNjYWxlOiAxO1xuICAgIH1cblxuICAgICY6aG92ZXIgJl9fY3RhIHtcbiAgICAgIGxldHRlci1zcGFjaW5nOiAwLjI1ZW07XG4gICAgfVxuXG4gICAgJjpob3ZlciAmX19hcnJvdyB7XG4gICAgICByb3RhdGU6IC00NWRlZztcbiAgICAgIGJhY2tncm91bmQ6IHJnYmEoMjAwLCA5NiwgNDIsIDAuMTUpO1xuICAgIH1cbiAgfVxufVxuXG4vLyAtLS0tLS0tLS0tIEluZGV4IC0tLS0tLS0tLS1cblxuLmRpdmlkZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDE2cHg7XG4gIGhlaWdodDogMTZweDtcbiAgbWFyZ2luLWJvdHRvbTogOHB4O1xuXG4gIEBpbmNsdWRlIHVwKG1kKSB7XG4gICAgbWFyZ2luLWJvdHRvbTogMTZweDtcbiAgfVxuXG4gICZfX2xhYmVsLFxuICAmX19jb3VudCB7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtbW9ubyk7XG4gICAgZm9udC1zaXplOiAxMHB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxNnB4O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgfVxuXG4gICZfX2xhYmVsIHtcbiAgICBsZXR0ZXItc3BhY2luZzogMC4zZW07XG4gICAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgfVxuXG4gICZfX2xpbmUge1xuICAgIGZsZXg6IDE7XG4gICAgaGVpZ2h0OiAxcHg7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tYm9yZGVyKTtcbiAgfVxuXG4gICZfX2NvdW50IHtcbiAgICBmb250LXZhcmlhbnQtbnVtZXJpYzogdGFidWxhci1udW1zO1xuICB9XG59XG5cbi5yb3dzIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbn1cblxuLnJvdyB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgZGlzcGxheTogYmxvY2s7XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xuXG4gICY6bGFzdC1jaGlsZCB7XG4gICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XG4gIH1cblxuICAmX19saW5lIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiAwO1xuICAgIGxlZnQ6IDA7XG4gICAgcmlnaHQ6IDA7XG4gICAgaGVpZ2h0OiAxcHg7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tdGVycmFjb3R0YSk7XG4gICAgdHJhbnNmb3JtLW9yaWdpbjogbGVmdDtcbiAgICBzY2FsZTogMCAxO1xuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICAgIHRyYW5zaXRpb246IHNjYWxlIDAuNXMgdmFyKC0tZWFzZS1zaWduYXR1cmUpO1xuICB9XG5cbiAgJl9faW5uZXIge1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgZ2FwOiAyMHB4O1xuICAgIHBhZGRpbmc6IDMycHggMTJweDtcbiAgICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuNXMgdmFyKC0tZWFzZS1zaWduYXR1cmUpO1xuXG4gICAgQGluY2x1ZGUgdXAobGcpIHtcbiAgICAgIGdhcDogMzJweDtcbiAgICAgIHBhZGRpbmc6IDQwcHggMTJweDtcbiAgICB9XG4gIH1cblxuICAmX19udW0ge1xuICAgIGZsZXg6IG5vbmU7XG4gICAgYWxpZ24tc2VsZjogZmxleC1zdGFydDtcbiAgICB3aWR0aDogNDBweDtcbiAgICBwYWRkaW5nLXRvcDogOHB4O1xuICAgIGZvbnQtZmFtaWx5OiB2YXIoLS1mb250LW1vbm8pO1xuICAgIGZvbnQtc2l6ZTogMTFweDtcbiAgICBsaW5lLWhlaWdodDogMS42O1xuICAgIGxldHRlci1zcGFjaW5nOiAwLjJlbTtcbiAgICBjb2xvcjogdmFyKC0tbXV0ZWQtZm9yZWdyb3VuZCk7XG4gICAgdHJhbnNpdGlvbjogY29sb3IgMC4zcyB2YXIoLS1lYXNlLWRlZmF1bHQpO1xuXG4gICAgQGluY2x1ZGUgdXAobGcpIHtcbiAgICAgIHdpZHRoOiA1NnB4O1xuICAgIH1cbiAgfVxuXG4gICZfX3RleHQge1xuICAgIGZsZXg6IDE7XG4gICAgbWluLXdpZHRoOiAwO1xuICAgIHRyYW5zaXRpb246IHRyYW5zbGF0ZSAwLjVzIHZhcigtLWVhc2Utc2lnbmF0dXJlKTtcbiAgfVxuXG4gICZfX3RpdGxlIHtcbiAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1kaXNwbGF5KTtcbiAgICBmb250LXNpemU6IDM2cHg7XG4gICAgbGluZS1oZWlnaHQ6IDEuMDI7XG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgICBsZXR0ZXItc3BhY2luZzogLTAuMDI1ZW07XG4gICAgY29sb3I6IHZhcigtLWZvcmVncm91bmQpO1xuXG4gICAgQGluY2x1ZGUgdXAobGcpIHtcbiAgICAgIGZvbnQtc2l6ZTogMy4yNXJlbTtcbiAgICB9XG4gIH1cblxuICAmX19zdW1tYXJ5IHtcbiAgICBtYXgtd2lkdGg6IDU3NnB4O1xuICAgIG1hcmdpbi10b3A6IDhweDtcbiAgICBmb250LXNpemU6IDAuOTVyZW07XG4gICAgbGluZS1oZWlnaHQ6IDEuNDI4NjtcbiAgICBjb2xvcjogdmFyKC0tbXV0ZWQtZm9yZWdyb3VuZCk7XG4gICAgQGluY2x1ZGUgbGluZS1jbGFtcCgxKTtcbiAgfVxuXG4gICZfX3RhZ3Mge1xuICAgIGRpc3BsYXk6IG5vbmU7XG5cbiAgICBAaW5jbHVkZSB1cChsZykge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXg6IG5vbmU7XG4gICAgICBmbGV4LXdyYXA6IHdyYXA7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcbiAgICAgIGdhcDogNnB4O1xuICAgICAgbWF4LXdpZHRoOiAyMjBweDtcbiAgICB9XG4gIH1cblxuICAmX19tZXRhIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXg6IG5vbmU7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBhbGlnbi1pdGVtczogZmxleC1lbmQ7XG4gICAgbWluLXdpZHRoOiA1NnB4O1xuICAgIHRleHQtYWxpZ246IHJpZ2h0O1xuICB9XG5cbiAgJl9fa2luZCB7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtbW9ubyk7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxNnB4O1xuICAgIGZvbnQtdmFyaWFudC1udW1lcmljOiB0YWJ1bGFyLW51bXM7XG4gICAgY29sb3I6IHZhcigtLWZvcmVncm91bmQpO1xuICB9XG5cbiAgJl9faG9zdCB7XG4gICAgbWFyZ2luLXRvcDogNHB4O1xuICAgIGZvbnQtZmFtaWx5OiB2YXIoLS1mb250LW1vbm8pO1xuICAgIGZvbnQtc2l6ZTogMTBweDtcbiAgICBsaW5lLWhlaWdodDogMS42O1xuICAgIGxldHRlci1zcGFjaW5nOiAwLjE1ZW07XG4gICAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgfVxuXG4gICZfX3RodW1iIHtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgICBmbGV4OiBub25lO1xuICAgIHdpZHRoOiAxMjBweDtcbiAgICBoZWlnaHQ6IDcycHg7XG4gICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICBib3JkZXItcmFkaXVzOiA2cHg7XG4gICAgYm94LXNoYWRvdzogMCAwIDAgMXB4IHJnYmEoMjAwLCA5NiwgNDIsIDAuMjUpO1xuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICAgIG9wYWNpdHk6IDA7XG4gICAgdHJhbnNsYXRlOiAxMnB4IDA7XG4gICAgc2NhbGU6IDAuOTU7XG4gICAgdHJhbnNpdGlvbi1wcm9wZXJ0eTogb3BhY2l0eSwgdHJhbnNmb3JtO1xuICAgIHRyYW5zaXRpb24tZHVyYXRpb246IDAuNXM7XG4gICAgdHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb246IHZhcigtLWVhc2Utc2lnbmF0dXJlKTtcblxuICAgIEBpbmNsdWRlIHVwKHhsKSB7XG4gICAgICBkaXNwbGF5OiBibG9jaztcbiAgICB9XG5cbiAgICBpbWcge1xuICAgICAgd2lkdGg6IDEwMCU7XG4gICAgICBoZWlnaHQ6IDEwMCU7XG4gICAgICBvYmplY3QtZml0OiBjb3ZlcjtcbiAgICAgIG9iamVjdC1wb3NpdGlvbjogdG9wIGxlZnQ7XG4gICAgfVxuICB9XG5cbiAgJl9fdGh1bWItc2hhZGUge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBpbnNldDogMDtcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQodG8gdG9wIHJpZ2h0LCByZ2JhKDI2LCAzMCwgMzYsIDAuNCksIHRyYW5zcGFyZW50LCB0cmFuc3BhcmVudCk7XG4gIH1cblxuICAmX19hcnJvdyB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4OiBub25lO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgd2lkdGg6IDQwcHg7XG4gICAgaGVpZ2h0OiA0MHB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xuICAgIGZvbnQtc2l6ZTogMTRweDtcbiAgICBjb2xvcjogdmFyKC0tbXV0ZWQtZm9yZWdyb3VuZCk7XG4gICAgdHJhbnNpdGlvbi1wcm9wZXJ0eTogYm9yZGVyLWNvbG9yLCBjb2xvciwgdHJhbnNmb3JtLCBiYWNrZ3JvdW5kLWNvbG9yO1xuICAgIHRyYW5zaXRpb24tZHVyYXRpb246IDAuNXM7XG4gICAgdHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb246IHZhcigtLWVhc2Utc2lnbmF0dXJlKTtcbiAgfVxuXG4gIEBpbmNsdWRlIGNhbi1ob3ZlciB7XG4gICAgJjpob3ZlciAmX19saW5lIHtcbiAgICAgIHNjYWxlOiAxIDE7XG4gICAgfVxuXG4gICAgJjpob3ZlciAmX19pbm5lciB7XG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDQyLCA1MCwgNjQsIDAuMjUpO1xuICAgIH1cblxuICAgICY6aG92ZXIgJl9fbnVtIHtcbiAgICAgIGNvbG9yOiB2YXIoLS10ZXJyYWNvdHRhLXRleHQpO1xuICAgIH1cblxuICAgICY6aG92ZXIgJl9fdGV4dCB7XG4gICAgICB0cmFuc2xhdGU6IDhweCAwO1xuICAgIH1cblxuICAgICY6aG92ZXIgJl9fdGh1bWIge1xuICAgICAgb3BhY2l0eTogMTtcbiAgICAgIHRyYW5zbGF0ZTogMCAwO1xuICAgICAgc2NhbGU6IDE7XG4gICAgfVxuXG4gICAgJjpob3ZlciAmX19hcnJvdyB7XG4gICAgICBib3JkZXItY29sb3I6IHZhcigtLXRlcnJhY290dGEpO1xuICAgICAgY29sb3I6IHZhcigtLXRlcnJhY290dGEpO1xuICAgICAgYmFja2dyb3VuZDogcmdiYSgyMDAsIDk2LCA0MiwgMC4xKTtcbiAgICAgIHJvdGF0ZTogLTQ1ZGVnO1xuICAgIH1cbiAgfVxufVxuXG4ubXJvdyB7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBwYWRkaW5nOiAyNHB4IDA7XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xuXG4gICY6bGFzdC1jaGlsZCB7XG4gICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XG4gIH1cblxuICAmX19pbm5lciB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcbiAgICBnYXA6IDE2cHg7XG4gIH1cblxuICAmX19udW0ge1xuICAgIGZsZXgtc2hyaW5rOiAwO1xuICAgIHBhZGRpbmctdG9wOiA4cHg7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtbW9ubyk7XG4gICAgZm9udC1zaXplOiAxMHB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxNnB4O1xuICAgIGxldHRlci1zcGFjaW5nOiAwLjJlbTtcbiAgICBjb2xvcjogdmFyKC0tdGVycmFjb3R0YS10ZXh0KTtcbiAgfVxuXG4gICZfX2JvZHkge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleDogMTtcbiAgICBnYXA6IDE2cHg7XG4gICAgbWluLXdpZHRoOiAwO1xuICB9XG5cbiAgJl9fdGV4dCB7XG4gICAgZmxleDogMTtcbiAgICBtaW4td2lkdGg6IDA7XG4gIH1cblxuICAmX190aXRsZSB7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtZGlzcGxheSk7XG4gICAgZm9udC1zaXplOiAyNHB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxLjE7XG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgICBsZXR0ZXItc3BhY2luZzogLTAuMDJlbTtcbiAgICBjb2xvcjogdmFyKC0tZm9yZWdyb3VuZCk7XG4gIH1cblxuICAmX19zdW1tYXJ5IHtcbiAgICBtYXJnaW4tdG9wOiA2cHg7XG4gICAgZm9udC1zaXplOiAxNHB4O1xuICAgIGxpbmUtaGVpZ2h0OiAyMHB4O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgICBAaW5jbHVkZSBsaW5lLWNsYW1wKDIpO1xuICB9XG5cbiAgJl9fbWV0YSB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGdhcDogOHB4O1xuICAgIG1hcmdpbi10b3A6IDEycHg7XG4gICAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtbW9ubyk7XG4gICAgZm9udC1zaXplOiAxMHB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxNnB4O1xuICAgIGZvbnQtdmFyaWFudC1udW1lcmljOiB0YWJ1bGFyLW51bXM7XG4gICAgY29sb3I6IHZhcigtLW11dGVkLWZvcmVncm91bmQpO1xuICB9XG5cbiAgJl9fZG90IHtcbiAgICB3aWR0aDogNHB4O1xuICAgIGhlaWdodDogNHB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDE2OCwgMTU5LCAxNDQsIDAuNCk7XG4gIH1cblxuICAmX192aWV3IHtcbiAgICBsZXR0ZXItc3BhY2luZzogMC4xNWVtO1xuICAgIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gICAgY29sb3I6IHZhcigtLXRlcnJhY290dGEtdGV4dCk7XG4gIH1cblxuICAmX190aHVtYiB7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIGZsZXgtc2hyaW5rOiAwO1xuICAgIHdpZHRoOiA5NnB4O1xuICAgIGhlaWdodDogOTZweDtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cy1tZCk7XG4gICAgYm94LXNoYWRvdzogMCAwIDAgMXB4IHZhcigtLWJvcmRlcik7XG5cbiAgICBpbWcge1xuICAgICAgd2lkdGg6IDEwMCU7XG4gICAgICBoZWlnaHQ6IDEwMCU7XG4gICAgICBvYmplY3QtZml0OiBjb3ZlcjtcbiAgICAgIG9iamVjdC1wb3NpdGlvbjogdG9wIGxlZnQ7XG4gICAgfVxuICB9XG59XG5cbi5tb3JlIHtcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogMTZweDtcbiAgZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtbW9ubyk7XG4gIGZvbnQtc2l6ZTogMTBweDtcbiAgbGluZS1oZWlnaHQ6IDE2cHg7XG4gIGxldHRlci1zcGFjaW5nOiAwLjI1ZW07XG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgdHJhbnNpdGlvbjogY29sb3IgMC4zcyB2YXIoLS1lYXNlLWRlZmF1bHQpO1xuXG4gICZfX2xpbmUge1xuICAgIHdpZHRoOiA0MHB4O1xuICAgIGhlaWdodDogMXB4O1xuICAgIGJhY2tncm91bmQ6IGN1cnJlbnRDb2xvcjtcbiAgICBvcGFjaXR5OiAwLjQ7XG4gICAgdHJhbnNpdGlvbi1wcm9wZXJ0eTogd2lkdGgsIG9wYWNpdHk7XG4gICAgdHJhbnNpdGlvbi1kdXJhdGlvbjogMC41cztcbiAgICB0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1kZWZhdWx0KTtcbiAgfVxuXG4gIEBpbmNsdWRlIGNhbi1ob3ZlciB7XG4gICAgJjpob3ZlciB7XG4gICAgICBjb2xvcjogdmFyKC0tdGVycmFjb3R0YS10ZXh0KTtcbiAgICB9XG5cbiAgICAmOmhvdmVyIC5tb3JlX19saW5lIHtcbiAgICAgIHdpZHRoOiA2NHB4O1xuICAgICAgb3BhY2l0eTogMTtcbiAgICB9XG4gIH1cbn1cbiIsIkB1c2UgJ3Nhc3M6bWFwJztcblxuLy8gU2FtZSBicmVha3BvaW50cyBhcyB0aGUgcmVmZXJlbmNlIChUYWlsd2luZCB2NCBkZWZhdWx0cywgbWluLXdpZHRoIG9ubHkpLlxuJGJyZWFrcG9pbnRzOiAoXG4gIHNtOiA0MHJlbSxcbiAgbWQ6IDQ4cmVtLFxuICBsZzogNjRyZW0sXG4gIHhsOiA4MHJlbSxcbik7XG5cbkBtaXhpbiB1cCgkYnApIHtcbiAgQG1lZGlhIChtaW4td2lkdGg6IG1hcC5nZXQoJGJyZWFrcG9pbnRzLCAkYnApKSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuLy8gRXZlcnkgaG92ZXIgc3R5bGUgbGl2ZXMgYmVoaW5kIChob3ZlcjogaG92ZXIpIHNvIHRhcHMgbmV2ZXIgbGVhdmUgc3RpY2t5IHN0YXRlcy5cbkBtaXhpbiBjYW4taG92ZXIge1xuICBAbWVkaWEgKGhvdmVyOiBob3Zlcikge1xuICAgIEBjb250ZW50O1xuICB9XG59XG5cbkBtaXhpbiBob3ZlciB7XG4gIEBpbmNsdWRlIGNhbi1ob3ZlciB7XG4gICAgJjpob3ZlciB7XG4gICAgICBAY29udGVudDtcbiAgICB9XG4gIH1cbn1cblxuQG1peGluIGxpbmUtY2xhbXAoJGxpbmVzKSB7XG4gIGRpc3BsYXk6IC13ZWJraXQtYm94O1xuICAtd2Via2l0LWJveC1vcmllbnQ6IHZlcnRpY2FsO1xuICAtd2Via2l0LWxpbmUtY2xhbXA6ICRsaW5lcztcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ },

/***/ 307
/*!*****************************************************!*\
  !*** ./src/app/sections/skills/skills.component.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SkillsComponent: () => (/* binding */ SkillsComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 2510);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 9999);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../core/gsap */ 653);
/* harmony import */ var _core_media_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../core/media.service */ 6657);
/* harmony import */ var _core_section_observer_directive__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../core/section-observer.directive */ 6517);
/* harmony import */ var _data_brand_icons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../data/brand-icons */ 7213);
/* harmony import */ var _data_portfolio_data__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../data/portfolio.data */ 3705);
/* harmony import */ var _shared_section_heading_section_heading_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../shared/section-heading/section-heading.component */ 7604);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 6124);









const _c0 = ["section"];
const _c1 = ["orbit"];
function SkillsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 8)(1, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4, "Inner \u2014 Frontend core");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](6, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](8, "Outer \u2014 Styling, data & tools");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵstyleProp"]("background", ctx_r0.rings[0].accent);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵstyleProp"]("background", ctx_r0.rings[1].accent);
  }
}
function SkillsComponent_Conditional_8_For_4_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "svg", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "path");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const skill_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("fill", skill_r3.color);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("d", ctx_r0.icons[skill_r3.icon]);
  }
}
function SkillsComponent_Conditional_8_For_4_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "span", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const skill_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵstyleProp"]("color", skill_r3.color);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx_r0.initialsOf(skill_r3));
  }
}
function SkillsComponent_Conditional_8_For_4_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 22)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const skill_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](skill_r3.name);
  }
}
function SkillsComponent_Conditional_8_For_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 17)(1, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("mouseenter", function SkillsComponent_Conditional_8_For_4_For_2_Template_div_mouseenter_1_listener() {
      const skill_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r0.setHovered(skill_r3));
    })("mouseleave", function SkillsComponent_Conditional_8_For_4_For_2_Template_div_mouseleave_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r0.setHovered(null));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](3, SkillsComponent_Conditional_8_For_4_For_2_Conditional_3_Template, 2, 2, "svg", 20)(4, SkillsComponent_Conditional_8_For_4_For_2_Conditional_4_Template, 2, 3, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](5, SkillsComponent_Conditional_8_For_4_For_2_Conditional_5_Template, 3, 1, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const skill_r3 = ctx.$implicit;
    const ring_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵstyleProp"]("border-color", ctx_r0.hovered() === skill_r3 ? ring_r4.accent : null)("box-shadow", ctx_r0.hovered() === skill_r3 ? "0 0 20px " + ring_r4.accent + "44" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵclassProp"]("is-hovered", ctx_r0.hovered() === skill_r3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](skill_r3.icon ? 3 : 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r0.hovered() === skill_r3 ? 5 : -1);
  }
}
function SkillsComponent_Conditional_8_For_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeaterCreate"](1, SkillsComponent_Conditional_8_For_4_For_2_Template, 6, 8, "div", 17, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ring_r4 = ctx.$implicit;
    const ɵ$index_34_r5 = ctx.$index;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵclassMap"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵinterpolate1"]("ring ring--", ɵ$index_34_r5));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵstyleProp"]("width", ring_r4.radius * 2, "px")("height", ring_r4.radius * 2, "px")("left", 220 - ring_r4.radius, "px")("top", 220 - ring_r4.radius, "px")("border-color", ring_r4.accent + (ɵ$index_34_r5 === 0 ? "55" : "44"))("box-shadow", ɵ$index_34_r5 === 0 ? "0 0 30px " + ring_r4.accent + "22" : "0 0 40px " + ring_r4.accent + "18");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeater"](ring_r4.skills);
  }
}
function SkillsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 9)(1, "div", 12, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeaterCreate"](3, SkillsComponent_Conditional_8_For_4_Template, 3, 15, "div", 13, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](7, "span", 15)(8, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("aria-label", ctx_r0.orbitLabel);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeater"](ctx_r0.rings);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", ctx_r0.initials, " ");
  }
}
function SkillsComponent_ng_template_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "li", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const skill_r6 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵstyleProp"]("color", skill_r6.ring === "inner" ? "var(--terracotta-text)" : ctx_r0.ringAccent(skill_r6))("border-color", ctx_r0.ringAccent(skill_r6) + (skill_r6.ring === "inner" ? "55" : "44"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", skill_r6.name, " ");
  }
}
function SkillsComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ul", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeaterCreate"](1, SkillsComponent_ng_template_9_For_2_Template, 2, 5, "li", 25, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeater"](ctx_r0.skills);
  }
}
const BUBBLE = 48;
class SkillsComponent {
  constructor(zone, cdr, media) {
    this.zone = zone;
    this.cdr = cdr;
    this.media = media;
    this.initials = _data_portfolio_data__WEBPACK_IMPORTED_MODULE_8__.PROFILE.initials;
    this.skills = _data_portfolio_data__WEBPACK_IMPORTED_MODULE_8__.SKILLS;
    this.icons = _data_brand_icons__WEBPACK_IMPORTED_MODULE_7__.BRAND_ICON_PATHS;
    this.headingLines = ['The Tools', 'of the Craft'];
    this.rings = [{
      radius: 110,
      period: 18,
      accent: '#c8602a',
      skills: _data_portfolio_data__WEBPACK_IMPORTED_MODULE_8__.SKILLS.filter(s => s.ring === 'inner')
    }, {
      radius: 190,
      period: -28,
      accent: '#60a5fa',
      skills: _data_portfolio_data__WEBPACK_IMPORTED_MODULE_8__.SKILLS.filter(s => s.ring === 'outer')
    }];
    this.orbitLabel = `Orbiting skills diagram: ${_data_portfolio_data__WEBPACK_IMPORTED_MODULE_8__.SKILLS.map(s => s.name).join(', ')}`;
    /** The orbit needs room and motion; otherwise the skills render as chips. */
    this.orbitMode = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "orbitMode"
    }] : /* istanbul ignore next */[]));
    this.hovered = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(null, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "hovered"
    }] : /* istanbul ignore next */[]));
    this.section = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('section', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "section"
    }] : /* istanbul ignore next */[]));
    this.orbitEls = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChildren)('orbit', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "orbitEls"
    }] : /* istanbul ignore next */[]));
    this.subscriptions = new rxjs__WEBPACK_IMPORTED_MODULE_2__.Subscription();
    this.orbitMode.set(media.wide.matches && !media.reducedMotion.matches);
  }
  initialsOf(skill) {
    return skill.abbr ?? skill.name.slice(0, 2).toUpperCase();
  }
  ringAccent(skill) {
    return skill.ring === 'inner' ? this.rings[0].accent : this.rings[1].accent;
  }
  ngAfterViewInit() {
    const section = this.section().nativeElement;
    if (this.media.reducedMotion.matches) {
      section.style.opacity = '1';
    } else {
      // The whole section fades in whichever layout is showing.
      this.zone.runOutsideAngular(() => {
        this.ctx = _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.context(() => {
          _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.fromTo(section, {
            opacity: 0
          }, {
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              invalidateOnRefresh: true
            }
          });
        });
      });
    }
    this.startOrbit();
    this.subscriptions.add((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.combineLatest)([this.media.wide.changes, this.media.reducedMotion.changes]).subscribe(([wide, reduced]) => {
      const orbit = wide && !reduced;
      if (orbit === this.orbitMode()) return;
      this.orbitMode.set(orbit);
      this.hovered.set(null);
      this.cdr.markForCheck();
    }));
  }
  setHovered(skill) {
    this.hovered.set(skill);
  }
  /** Spins both rings with requestAnimationFrame, pausing while the pointer is over the diagram. */
  startOrbit() {
    this.stopOrbit?.();
    this.orbitCtx?.revert();
    const orbit = this.orbitEls()[0]?.nativeElement;
    if (!orbit) return;
    this.zone.runOutsideAngular(() => {
      if (!this.media.reducedMotion.matches) {
        this.orbitCtx = _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.context(() => {
          _core_gsap__WEBPACK_IMPORTED_MODULE_4__.gsap.fromTo(orbit, {
            scale: 0.85
          }, {
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: this.section().nativeElement,
              start: 'top 75%'
            }
          });
        });
      }
      const rings = this.rings.map((ring, r) => ({
        ...ring,
        phase: 0,
        bubbles: Array.from(orbit.querySelectorAll(`.ring--${r} > .bubble`))
      }));
      let paused = false;
      let last = 0;
      let frame = 0;
      const place = () => rings.forEach(ring => ring.bubbles.forEach((bubble, i) => {
        const angle = ring.phase + i / ring.bubbles.length * Math.PI * 2;
        const x = ring.radius + ring.radius * Math.cos(angle) - BUBBLE / 2;
        const y = ring.radius + ring.radius * Math.sin(angle) - BUBBLE / 2;
        bubble.style.transform = `translate(${x}px, ${y}px)`;
      }));
      const tick = now => {
        if (!paused) {
          const dt = last ? (now - last) / 1000 : 0;
          rings.forEach(ring => ring.phase += Math.PI * 2 / ring.period * dt);
          place();
        }
        last = now;
        frame = requestAnimationFrame(tick);
      };
      place();
      frame = requestAnimationFrame(tick);
      const pause = () => paused = true;
      const resume = () => paused = false;
      orbit.addEventListener('mouseenter', pause);
      orbit.addEventListener('mouseleave', resume);
      this.stopOrbit = () => {
        cancelAnimationFrame(frame);
        orbit.removeEventListener('mouseenter', pause);
        orbit.removeEventListener('mouseleave', resume);
      };
    });
  }
  ngOnDestroy() {
    this.subscriptions.unsubscribe();
    this.stopOrbit?.();
    this.orbitCtx?.revert();
    this.ctx?.revert();
  }
  static {
    this.ɵfac = function SkillsComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || SkillsComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_core_media_service__WEBPACK_IMPORTED_MODULE_5__.MediaService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
      type: SkillsComponent,
      selectors: [["app-skills"]],
      viewQuery: function SkillsComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵviewQuerySignal"](ctx.section, _c0, 5)(ctx.orbitEls, _c1, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵqueryAdvance"](2);
        }
      },
      decls: 11,
      vars: 4,
      consts: [["section", ""], ["chips", ""], ["orbit", ""], ["id", "skills", "aria-label", "Skills \u2014 The Practice", "appSection", "skills", 1, "container-site", "section-pad", "skills", 3, "sectionThreshold"], [1, "skills__grid"], [1, "skills__left"], ["kicker", "05 \u00B7 The Practice", 3, "lines"], [1, "skills__lede"], [1, "skills__legend"], [1, "skills__orbit-wrap"], [1, "skills__legend-row"], ["aria-hidden", "true", 1, "skills__legend-line"], ["role", "img", 1, "orbit"], [3, "class", "width", "height", "left", "top", "border-color", "box-shadow"], [1, "orbit__center"], ["aria-hidden", "true", 1, "orbit__pulse", "orbit__pulse--near"], ["aria-hidden", "true", 1, "orbit__pulse", "orbit__pulse--far"], [1, "bubble"], [1, "bubble__hit", 3, "mouseenter", "mouseleave"], [1, "bubble__disc"], ["viewBox", "0 0 24 24", "width", "22", "height", "22", "aria-hidden", "true"], [1, "bubble__abbr", 3, "color"], [1, "bubble__tip"], [1, "bubble__abbr"], [1, "skills__chips"], [1, "chip", 3, "color", "border-color"], [1, "chip"]],
      template: function SkillsComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "section", 3, 0)(2, "div", 4)(3, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](4, "app-section-heading", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "p", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](6, " The technologies I reach for every day \u2014 from Angular and RxJS to styling systems, data and the tools that ship it. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](7, SkillsComponent_Conditional_7_Template, 9, 4, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](8, SkillsComponent_Conditional_8_Template, 9, 2, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](9, SkillsComponent_ng_template_9_Template, 3, 0, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("sectionThreshold", 0.3);
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("lines", ctx.headingLines);
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.orbitMode() ? 7 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.orbitMode() ? 8 : -1);
        }
      },
      dependencies: [_shared_section_heading_section_heading_component__WEBPACK_IMPORTED_MODULE_9__.SectionHeadingComponent, _core_section_observer_directive__WEBPACK_IMPORTED_MODULE_6__.SectionObserverDirective],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n.skills__grid[_ngcontent-%COMP%] {\n  display: grid;\n  align-items: center;\n  gap: 48px;\n}\n@media (min-width: 64rem) {\n  .skills__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 9fr 11fr;\n    gap: 64px;\n  }\n}\n.skills__left[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 32px;\n}\n.skills__lede[_ngcontent-%COMP%] {\n  max-width: 384px;\n  line-height: 1.625;\n  color: var(--%NS%muted-foreground);\n}\n.skills__legend[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.skills__legend-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.skills__legend-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 12px;\n  line-height: 16px;\n  color: var(--%NS%muted-foreground);\n}\n.skills__legend-line[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 1px;\n}\n.skills__orbit-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n}\n.skills__chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n.chip[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  border: 1px solid;\n  border-radius: 9999px;\n  font-family: var(--%NS%font-mono);\n  font-size: 12px;\n  line-height: 16px;\n}\n\n.orbit[_ngcontent-%COMP%] {\n  position: relative;\n  width: 440px;\n  height: 440px;\n  transform-origin: center;\n}\n.orbit__center[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 184px;\n  left: 184px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 72px;\n  height: 72px;\n  border: 1.5px solid var(--%NS%border);\n  border-radius: 50%;\n  background: linear-gradient(135deg, #2a3240, #1a1e24);\n  box-shadow: 0 0 30px rgba(200, 96, 42, 0.2);\n  font-family: var(--%NS%font-display);\n  font-size: 18px;\n  font-weight: 700;\n  color: var(--%NS%terracotta-text-raised);\n}\n.orbit__pulse[_ngcontent-%COMP%] {\n  position: absolute;\n  border: 1px solid rgba(200, 96, 42, 0.267);\n  border-radius: 50%;\n  pointer-events: none;\n  animation: orb-pulse 2.5s ease-in-out infinite;\n}\n.orbit__pulse--near[_ngcontent-%COMP%] {\n  inset: -8px;\n  animation-delay: 0.8s;\n}\n.orbit__pulse--far[_ngcontent-%COMP%] {\n  inset: -16px;\n  animation-delay: 1.6s;\n}\n\n.ring[_ngcontent-%COMP%] {\n  position: absolute;\n  border: 1px solid;\n  border-radius: 50%;\n  pointer-events: none;\n}\n\n.bubble[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  pointer-events: auto;\n}\n.bubble__hit[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 48px;\n  height: 48px;\n}\n.bubble__disc[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  width: 48px;\n  height: 48px;\n  border: 1.5px solid var(--%NS%border);\n  border-radius: 50%;\n  background: var(--%NS%card);\n  cursor: default;\n  -webkit-user-select: none;\n          user-select: none;\n  transform: scale(1);\n  transition: all 0.2s var(--%NS%ease-out);\n}\n.bubble__disc.is-hovered[_ngcontent-%COMP%] {\n  transform: scale(1.2);\n}\n.bubble__abbr[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 13.44px;\n  font-weight: 700;\n}\n.bubble__tip[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 100%;\n  left: 50%;\n  z-index: 50;\n  margin-top: 8px;\n  padding: 4px 8px;\n  border: 1px solid var(--%NS%border);\n  border-radius: var(--%NS%radius-md);\n  background: var(--%NS%card);\n  transform: translateX(-50%);\n  white-space: nowrap;\n  pointer-events: none;\n}\n.bubble__tip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 10px;\n  line-height: 16px;\n  color: var(--%NS%foreground);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2VjdGlvbnMvc2tpbGxzL3NraWxscy5jb21wb25lbnQuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy9zdHlsZXMvX21peGlucy5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUVBO0VBQ0UsY0FBQTtBQURGOztBQUtFO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtBQUZKO0FDR0U7RURKQTtJQU1JLCtCQUFBO0lBQ0EsU0FBQTtFQURKO0FBQ0Y7QUFJRTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLFNBQUE7QUFGSjtBQUtFO0VBQ0UsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLDhCQUFBO0FBSEo7QUFNRTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLFNBQUE7QUFKSjtBQU9FO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtBQUxKO0FBT0k7RUFDRSw2QkFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLDhCQUFBO0FBTE47QUFTRTtFQUNFLFdBQUE7RUFDQSxXQUFBO0FBUEo7QUFVRTtFQUNFLGFBQUE7RUFDQSx1QkFBQTtBQVJKO0FBV0U7RUFDRSxhQUFBO0VBQ0EsZUFBQTtFQUNBLFFBQUE7QUFUSjs7QUFhQTtFQUNFLGlCQUFBO0VBQ0EsaUJBQUE7RUFDQSxxQkFBQTtFQUNBLDZCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0FBVkY7O0FBYUE7RUFDRSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esd0JBQUE7QUFWRjtBQVlFO0VBQ0Usa0JBQUE7RUFDQSxVQUFBO0VBQ0EsV0FBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxpQ0FBQTtFQUNBLGtCQUFBO0VBQ0EscURBQUE7RUFDQSwyQ0FBQTtFQUNBLGdDQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0Esb0NBQUE7QUFWSjtBQWFFO0VBQ0Usa0JBQUE7RUFDQSwwQ0FBQTtFQUNBLGtCQUFBO0VBQ0Esb0JBQUE7RUFDQSw4Q0FBQTtBQVhKO0FBYUk7RUFDRSxXQUFBO0VBQ0EscUJBQUE7QUFYTjtBQWNJO0VBQ0UsWUFBQTtFQUNBLHFCQUFBO0FBWk47O0FBa0JBO0VBQ0Usa0JBQUE7RUFDQSxpQkFBQTtFQUNBLGtCQUFBO0VBQ0Esb0JBQUE7QUFmRjs7QUFrQkE7RUFDRSxrQkFBQTtFQUNBLE1BQUE7RUFDQSxPQUFBO0VBQ0Esb0JBQUE7QUFmRjtBQWlCRTtFQUNFLGtCQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtBQWZKO0FBa0JFO0VBQ0UsYUFBQTtFQUNBLHNCQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsaUNBQUE7RUFDQSxrQkFBQTtFQUNBLHVCQUFBO0VBQ0EsZUFBQTtFQUNBLHlCQUFBO1VBQUEsaUJBQUE7RUFDQSxtQkFBQTtFQUNBLG9DQUFBO0FBaEJKO0FBa0JJO0VBQ0UscUJBQUE7QUFoQk47QUFvQkU7RUFDRSw2QkFBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7QUFsQko7QUFxQkU7RUFDRSxrQkFBQTtFQUNBLFNBQUE7RUFDQSxTQUFBO0VBQ0EsV0FBQTtFQUNBLGVBQUE7RUFDQSxnQkFBQTtFQUNBLCtCQUFBO0VBQ0EsK0JBQUE7RUFDQSx1QkFBQTtFQUNBLDJCQUFBO0VBQ0EsbUJBQUE7RUFDQSxvQkFBQTtBQW5CSjtBQXFCSTtFQUNFLDZCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0Esd0JBQUE7QUFuQk4iLCJzb3VyY2VzQ29udGVudCI6WyJAdXNlICdtaXhpbnMnIGFzICo7XG5cbjpob3N0IHtcbiAgZGlzcGxheTogYmxvY2s7XG59XG5cbi5za2lsbHMge1xuICAmX19ncmlkIHtcbiAgICBkaXNwbGF5OiBncmlkO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgZ2FwOiA0OHB4O1xuXG4gICAgQGluY2x1ZGUgdXAobGcpIHtcbiAgICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogOWZyIDExZnI7XG4gICAgICBnYXA6IDY0cHg7XG4gICAgfVxuICB9XG5cbiAgJl9fbGVmdCB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGdhcDogMzJweDtcbiAgfVxuXG4gICZfX2xlZGUge1xuICAgIG1heC13aWR0aDogMzg0cHg7XG4gICAgbGluZS1oZWlnaHQ6IDEuNjI1O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZC1mb3JlZ3JvdW5kKTtcbiAgfVxuXG4gICZfX2xlZ2VuZCB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGdhcDogMTJweDtcbiAgfVxuXG4gICZfX2xlZ2VuZC1yb3cge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBnYXA6IDEycHg7XG5cbiAgICBzcGFuIHtcbiAgICAgIGZvbnQtZmFtaWx5OiB2YXIoLS1mb250LW1vbm8pO1xuICAgICAgZm9udC1zaXplOiAxMnB4O1xuICAgICAgbGluZS1oZWlnaHQ6IDE2cHg7XG4gICAgICBjb2xvcjogdmFyKC0tbXV0ZWQtZm9yZWdyb3VuZCk7XG4gICAgfVxuICB9XG5cbiAgJl9fbGVnZW5kLWxpbmUge1xuICAgIHdpZHRoOiAzMnB4O1xuICAgIGhlaWdodDogMXB4O1xuICB9XG5cbiAgJl9fb3JiaXQtd3JhcCB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgfVxuXG4gICZfX2NoaXBzIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtd3JhcDogd3JhcDtcbiAgICBnYXA6IDhweDtcbiAgfVxufVxuXG4uY2hpcCB7XG4gIHBhZGRpbmc6IDZweCAxMnB4O1xuICBib3JkZXI6IDFweCBzb2xpZDtcbiAgYm9yZGVyLXJhZGl1czogOTk5OXB4O1xuICBmb250LWZhbWlseTogdmFyKC0tZm9udC1tb25vKTtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBsaW5lLWhlaWdodDogMTZweDtcbn1cblxuLm9yYml0IHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICB3aWR0aDogNDQwcHg7XG4gIGhlaWdodDogNDQwcHg7XG4gIHRyYW5zZm9ybS1vcmlnaW46IGNlbnRlcjtcblxuICAmX19jZW50ZXIge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICB0b3A6IDE4NHB4O1xuICAgIGxlZnQ6IDE4NHB4O1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICB3aWR0aDogNzJweDtcbiAgICBoZWlnaHQ6IDcycHg7XG4gICAgYm9yZGVyOiAxLjVweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xuICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMmEzMjQwLCAjMWExZTI0KTtcbiAgICBib3gtc2hhZG93OiAwIDAgMzBweCByZ2JhKDIwMCwgOTYsIDQyLCAwLjIpO1xuICAgIGZvbnQtZmFtaWx5OiB2YXIoLS1mb250LWRpc3BsYXkpO1xuICAgIGZvbnQtc2l6ZTogMThweDtcbiAgICBmb250LXdlaWdodDogNzAwO1xuICAgIGNvbG9yOiB2YXIoLS10ZXJyYWNvdHRhLXRleHQtcmFpc2VkKTtcbiAgfVxuXG4gICZfX3B1bHNlIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyMDAsIDk2LCA0MiwgMC4yNjcpO1xuICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgICBwb2ludGVyLWV2ZW50czogbm9uZTtcbiAgICBhbmltYXRpb246IG9yYi1wdWxzZSAyLjVzIGVhc2UtaW4tb3V0IGluZmluaXRlO1xuXG4gICAgJi0tbmVhciB7XG4gICAgICBpbnNldDogLThweDtcbiAgICAgIGFuaW1hdGlvbi1kZWxheTogMC44cztcbiAgICB9XG5cbiAgICAmLS1mYXIge1xuICAgICAgaW5zZXQ6IC0xNnB4O1xuICAgICAgYW5pbWF0aW9uLWRlbGF5OiAxLjZzO1xuICAgIH1cbiAgfVxufVxuXG4vLyBCdWJibGVzIGFyZSBwb3NpdGlvbmVkIGFnYWluc3QgdGhlIHJpbmcncyBwYWRkaW5nIGJveCwgYXMgaW4gdGhlIHJlZmVyZW5jZS5cbi5yaW5nIHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICBib3JkZXI6IDFweCBzb2xpZDtcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcbn1cblxuLmJ1YmJsZSB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiAwO1xuICBsZWZ0OiAwO1xuICBwb2ludGVyLWV2ZW50czogYXV0bztcblxuICAmX19oaXQge1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgd2lkdGg6IDQ4cHg7XG4gICAgaGVpZ2h0OiA0OHB4O1xuICB9XG5cbiAgJl9fZGlzYyB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgd2lkdGg6IDQ4cHg7XG4gICAgaGVpZ2h0OiA0OHB4O1xuICAgIGJvcmRlcjogMS41cHggc29saWQgdmFyKC0tYm9yZGVyKTtcbiAgICBib3JkZXItcmFkaXVzOiA1MCU7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tY2FyZCk7XG4gICAgY3Vyc29yOiBkZWZhdWx0O1xuICAgIHVzZXItc2VsZWN0OiBub25lO1xuICAgIHRyYW5zZm9ybTogc2NhbGUoMSk7XG4gICAgdHJhbnNpdGlvbjogYWxsIDAuMnMgdmFyKC0tZWFzZS1vdXQpO1xuXG4gICAgJi5pcy1ob3ZlcmVkIHtcbiAgICAgIHRyYW5zZm9ybTogc2NhbGUoMS4yKTtcbiAgICB9XG4gIH1cblxuICAmX19hYmJyIHtcbiAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1tb25vKTtcbiAgICBmb250LXNpemU6IDEzLjQ0cHg7XG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgfVxuXG4gICZfX3RpcCB7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHRvcDogMTAwJTtcbiAgICBsZWZ0OiA1MCU7XG4gICAgei1pbmRleDogNTA7XG4gICAgbWFyZ2luLXRvcDogOHB4O1xuICAgIHBhZGRpbmc6IDRweCA4cHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcbiAgICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMtbWQpO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWNhcmQpO1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtNTAlKTtcbiAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuXG4gICAgc3BhbiB7XG4gICAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1tb25vKTtcbiAgICAgIGZvbnQtc2l6ZTogMTBweDtcbiAgICAgIGxpbmUtaGVpZ2h0OiAxNnB4O1xuICAgICAgY29sb3I6IHZhcigtLWZvcmVncm91bmQpO1xuICAgIH1cbiAgfVxufVxuIiwiQHVzZSAnc2FzczptYXAnO1xuXG4vLyBTYW1lIGJyZWFrcG9pbnRzIGFzIHRoZSByZWZlcmVuY2UgKFRhaWx3aW5kIHY0IGRlZmF1bHRzLCBtaW4td2lkdGggb25seSkuXG4kYnJlYWtwb2ludHM6IChcbiAgc206IDQwcmVtLFxuICBtZDogNDhyZW0sXG4gIGxnOiA2NHJlbSxcbiAgeGw6IDgwcmVtLFxuKTtcblxuQG1peGluIHVwKCRicCkge1xuICBAbWVkaWEgKG1pbi13aWR0aDogbWFwLmdldCgkYnJlYWtwb2ludHMsICRicCkpIHtcbiAgICBAY29udGVudDtcbiAgfVxufVxuXG4vLyBFdmVyeSBob3ZlciBzdHlsZSBsaXZlcyBiZWhpbmQgKGhvdmVyOiBob3Zlcikgc28gdGFwcyBuZXZlciBsZWF2ZSBzdGlja3kgc3RhdGVzLlxuQG1peGluIGNhbi1ob3ZlciB7XG4gIEBtZWRpYSAoaG92ZXI6IGhvdmVyKSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuQG1peGluIGhvdmVyIHtcbiAgQGluY2x1ZGUgY2FuLWhvdmVyIHtcbiAgICAmOmhvdmVyIHtcbiAgICAgIEBjb250ZW50O1xuICAgIH1cbiAgfVxufVxuXG5AbWl4aW4gbGluZS1jbGFtcCgkbGluZXMpIHtcbiAgZGlzcGxheTogLXdlYmtpdC1ib3g7XG4gIC13ZWJraXQtYm94LW9yaWVudDogdmVydGljYWw7XG4gIC13ZWJraXQtbGluZS1jbGFtcDogJGxpbmVzO1xuICBvdmVyZmxvdzogaGlkZGVuO1xufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ },

/***/ 1189
/*!*********************************!*\
  !*** ./src/app/shared/color.ts ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   alpha: () => (/* binding */ alpha)
/* harmony export */ });
/** `#rrggbb` → `rgba(r,g,b,alpha)`, for the per-item accent tints. */
function alpha(hex, value) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${value})`;
}

/***/ },

/***/ 1828
/*!***********************************************!*\
  !*** ./src/app/shared/icon/icon.component.ts ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   IconComponent: () => (/* binding */ IconComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 6124);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7878);


const _c0 = ["svg"];
// Lucide icons (https://lucide.dev, ISC license) — the set the reference uses.
const ICONS = {
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  'folder-kanban': '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',
  'code-xml': '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
  mail: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
  'mail-check': '<path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/><path d="m16 19 2 2 4-4"/>',
  download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
  'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
  'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  'octagon-x': '<path d="m15 9-6 6"/><path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"/><path d="m9 9 6 6"/>'
};
class IconComponent {
  constructor(renderer) {
    this.renderer = renderer;
    this.name = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(/* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "name"
    }] : /* istanbul ignore next */[]));
    this.svg = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('svg', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "svg"
    }] : /* istanbul ignore next */[]));
  }
  ngAfterViewInit() {
    // The markup is a trusted constant from the table above.
    this.renderer.setProperty(this.svg().nativeElement, 'innerHTML', ICONS[this.name()]);
  }
  static {
    this.ɵfac = function IconComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || IconComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.Renderer2));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: IconComponent,
      selectors: [["app-icon"]],
      viewQuery: function IconComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵviewQuerySignal"](ctx.svg, _c0, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵqueryAdvance"]();
        }
      },
      inputs: {
        name: [1, "name"]
      },
      decls: 2,
      vars: 0,
      consts: [["svg", ""], ["xmlns", "http://www.w3.org/2000/svg", "width", "24", "height", "24", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"]],
      template: function IconComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdomElement"](0, "svg", 1, 0);
        }
      },
      styles: ["[_nghost-%COMP%] {\n  display: contents;\n}\n\nsvg[_ngcontent-%COMP%] {\n  width: var(--%NS%icon-size, 16px);\n  height: var(--%NS%icon-size, 16px);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2hhcmVkL2ljb24vaWNvbi5jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFBUSxpQkFBQTtBQUVSOztBQUY2QjtFQUFNLDZCQUFBO0VBQStCLDhCQUFBO0FBT2xFIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3QgeyBkaXNwbGF5OiBjb250ZW50czsgfSBzdmcgeyB3aWR0aDogdmFyKC0taWNvbi1zaXplLCAxNnB4KTsgaGVpZ2h0OiB2YXIoLS1pY29uLXNpemUsIDE2cHgpOyB9Il0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ },

/***/ 7321
/*!**********************************************!*\
  !*** ./src/app/shared/magnetic.directive.ts ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MagneticDirective: () => (/* binding */ MagneticDirective)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 6124);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../core/gsap */ 653);



/** Pulls the host towards the pointer while it hovers (render it only on hover-capable devices). */
class MagneticDirective {
  constructor(host, zone) {
    this.host = host;
    this.zone = zone;
    this.magneticStrength = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(0.3, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "magneticStrength"
    }] : /* istanbul ignore next */[]));
  }
  ngAfterViewInit() {
    const el = this.host.nativeElement;
    this.zone.runOutsideAngular(() => {
      const xTo = _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.quickTo(el, 'x', {
        duration: 0.4,
        ease: 'power3.out'
      });
      const yTo = _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.quickTo(el, 'y', {
        duration: 0.4,
        ease: 'power3.out'
      });
      const move = event => {
        const rect = el.getBoundingClientRect();
        xTo((event.clientX - rect.left - rect.width / 2) * this.magneticStrength());
        yTo((event.clientY - rect.top - rect.height / 2) * this.magneticStrength());
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener('mousemove', move);
      el.addEventListener('mouseleave', leave);
      this.removeListeners = () => {
        el.removeEventListener('mousemove', move);
        el.removeEventListener('mouseleave', leave);
        _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.killTweensOf(el);
      };
    });
  }
  ngOnDestroy() {
    this.removeListeners?.();
  }
  static {
    this.ɵfac = function MagneticDirective_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || MagneticDirective)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ElementRef), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone));
    };
  }
  static {
    this.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineDirective"]({
      type: MagneticDirective,
      selectors: [["", "appMagnetic", ""]],
      inputs: {
        magneticStrength: [1, "magneticStrength"]
      }
    });
  }
}

/***/ },

/***/ 7604
/*!*********************************************************************!*\
  !*** ./src/app/shared/section-heading/section-heading.component.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SectionHeadingComponent: () => (/* binding */ SectionHeadingComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../core/gsap */ 653);
/* harmony import */ var _core_media_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/media.service */ 6657);
/* harmony import */ var _split_chars__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../split-chars */ 1914);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 6124);





const _c0 = ["root"];
const _c1 = ["kickerEl"];
const _c2 = ["titleEl"];
const _c3 = ["line"];
function SectionHeadingComponent_For_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementStart"](0, "span", 10, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementEnd"]();
  }
  if (rf & 2) {
    const line_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](line_r1);
  }
}
class SectionHeadingComponent {
  constructor(zone, media) {
    this.zone = zone;
    this.media = media;
    /** e.g. "02 · The Origin" */
    this.kicker = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(/* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "kicker"
    }] : /* istanbul ignore next */[]));
    /** The title, one entry per line. */
    this.lines = _angular_core__WEBPACK_IMPORTED_MODULE_0__.input.required(/* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "lines"
    }] : /* istanbul ignore next */[]));
    this.root = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('root', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "root"
    }] : /* istanbul ignore next */[]));
    this.kickerEl = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('kickerEl', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "kickerEl"
    }] : /* istanbul ignore next */[]));
    this.titleEl = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChild)('titleEl', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "titleEl"
    }] : /* istanbul ignore next */[]));
    this.lineEls = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.viewChildren)('line', /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "lineEls"
    }] : /* istanbul ignore next */[]));
  }
  ngAfterViewInit() {
    const kicker = this.kickerEl().nativeElement;
    const title = this.titleEl().nativeElement;
    if (this.media.reducedMotion.matches) {
      _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.set([kicker, title], {
        opacity: 1
      });
      return;
    }
    this.zone.runOutsideAngular(() => {
      this.ctx = _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.context(() => {
        const chars = Array.from(this.lineEls()).flatMap(line => (0,_split_chars__WEBPACK_IMPORTED_MODULE_4__.splitChars)(line.nativeElement));
        const trigger = {
          trigger: this.root().nativeElement,
          start: 'top 80%',
          invalidateOnRefresh: true
        };
        _core_gsap__WEBPACK_IMPORTED_MODULE_2__.ScrollTrigger.create({
          ...trigger,
          onEnter: () => _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.set(title, {
            opacity: 1
          })
        });
        _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.fromTo(kicker, {
          y: 8,
          opacity: 0
        }, {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power3.out',
          scrollTrigger: trigger
        });
        // Chars are not pre-hidden: the title appears whole, then each letter drops and
        // rises back in a left-to-right wave — the reference's exact behaviour.
        _core_gsap__WEBPACK_IMPORTED_MODULE_2__.gsap.fromTo(chars, {
          y: '110%',
          opacity: 0
        }, {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power4.out',
          stagger: 0.03,
          immediateRender: false,
          scrollTrigger: trigger
        });
      });
    });
  }
  ngOnDestroy() {
    this.ctx?.revert();
  }
  static {
    this.ɵfac = function SectionHeadingComponent_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || SectionHeadingComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_media_service__WEBPACK_IMPORTED_MODULE_3__.MediaService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
      type: SectionHeadingComponent,
      selectors: [["app-section-heading"]],
      viewQuery: function SectionHeadingComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuerySignal"](ctx.root, _c0, 5)(ctx.kickerEl, _c1, 5)(ctx.titleEl, _c2, 5)(ctx.lineEls, _c3, 5);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryAdvance"](4);
        }
      },
      inputs: {
        kicker: [1, "kicker"],
        lines: [1, "lines"]
      },
      decls: 13,
      vars: 2,
      consts: [["root", ""], ["kickerEl", ""], ["titleEl", ""], ["line", ""], [1, "sh"], ["aria-hidden", "true", 1, "sh__bar"], [1, "sh__col"], [1, "sh__kicker"], [1, "sh__title"], [1, "sr-only"], ["aria-hidden", "true", 1, "title-line"]],
      template: function SectionHeadingComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementStart"](0, "div", 4, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElement"](2, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementStart"](3, "div", 6)(4, "p", 7, 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementStart"](7, "h2", 8, 2)(9, "span", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrepeaterCreate"](11, SectionHeadingComponent_For_12_Template, 3, 1, "span", 10, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrepeaterTrackByIndex"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdomElementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx.kicker());
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx.lines().join(" "));
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrepeater"](ctx.lines());
        }
      },
      styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n.sh[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n}\n.sh__bar[_ngcontent-%COMP%] {\n  flex: none;\n  width: 3px;\n  height: 80px;\n  margin-top: 6px;\n  border-radius: 2px;\n  background: linear-gradient(to bottom, #c8602a, rgba(200, 96, 42, 0.1));\n}\n@media (min-width: 48rem) {\n  .sh__bar[_ngcontent-%COMP%] {\n    height: 150px;\n  }\n}\n.sh__col[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.sh__kicker[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-mono);\n  font-size: 12px;\n  line-height: 16px;\n  letter-spacing: 0.2em;\n  text-transform: uppercase;\n  color: var(--%NS%terracotta-text);\n  opacity: 0;\n}\n.sh__title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 700;\n  font-size: 36px;\n  line-height: 1.25;\n  letter-spacing: -0.03em;\n  color: var(--%NS%foreground);\n  opacity: 0;\n  will-change: transform;\n}\n@media (min-width: 48rem) {\n  .sh__title[_ngcontent-%COMP%] {\n    font-size: 48px;\n  }\n}\n\n.title-line[_ngcontent-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2hhcmVkL3NlY3Rpb24taGVhZGluZy9zZWN0aW9uLWhlYWRpbmcuY29tcG9uZW50LnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvc3R5bGVzL19taXhpbnMuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFFQTtFQUNFLGNBQUE7QUFERjs7QUFJQTtFQUNFLGFBQUE7RUFDQSx1QkFBQTtFQUNBLFNBQUE7QUFERjtBQUdFO0VBQ0UsVUFBQTtFQUNBLFVBQUE7RUFDQSxZQUFBO0VBQ0EsZUFBQTtFQUNBLGtCQUFBO0VBQ0EsdUVBQUE7QUFESjtBQ0xFO0VEQUE7SUFTSSxhQUFBO0VBQUo7QUFDRjtBQUdFO0VBQ0UsYUFBQTtFQUNBLHNCQUFBO0VBQ0EsU0FBQTtBQURKO0FBSUU7RUFDRSw2QkFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLHFCQUFBO0VBQ0EseUJBQUE7RUFDQSw2QkFBQTtFQUNBLFVBQUE7QUFGSjtBQUtFO0VBQ0UsZ0NBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLHVCQUFBO0VBQ0Esd0JBQUE7RUFDQSxVQUFBO0VBQ0Esc0JBQUE7QUFISjtBQ2xDRTtFRDZCQTtJQVdJLGVBQUE7RUFGSjtBQUNGOztBQU1BO0VBQ0UsY0FBQTtBQUhGIiwic291cmNlc0NvbnRlbnQiOlsiQHVzZSAnbWl4aW5zJyBhcyAqO1xuXG46aG9zdCB7XG4gIGRpc3BsYXk6IGJsb2NrO1xufVxuXG4uc2gge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcbiAgZ2FwOiAxNnB4O1xuXG4gICZfX2JhciB7XG4gICAgZmxleDogbm9uZTtcbiAgICB3aWR0aDogM3B4O1xuICAgIGhlaWdodDogODBweDtcbiAgICBtYXJnaW4tdG9wOiA2cHg7XG4gICAgYm9yZGVyLXJhZGl1czogMnB4O1xuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCh0byBib3R0b20sICNjODYwMmEsIHJnYmEoMjAwLCA5NiwgNDIsIDAuMSkpO1xuXG4gICAgQGluY2x1ZGUgdXAobWQpIHtcbiAgICAgIGhlaWdodDogMTUwcHg7XG4gICAgfVxuICB9XG5cbiAgJl9fY29sIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgZ2FwOiAxMnB4O1xuICB9XG5cbiAgJl9fa2lja2VyIHtcbiAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1tb25vKTtcbiAgICBmb250LXNpemU6IDEycHg7XG4gICAgbGluZS1oZWlnaHQ6IDE2cHg7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuMmVtO1xuICAgIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gICAgY29sb3I6IHZhcigtLXRlcnJhY290dGEtdGV4dCk7XG4gICAgb3BhY2l0eTogMDtcbiAgfVxuXG4gICZfX3RpdGxlIHtcbiAgICBmb250LWZhbWlseTogdmFyKC0tZm9udC1kaXNwbGF5KTtcbiAgICBmb250LXdlaWdodDogNzAwO1xuICAgIGZvbnQtc2l6ZTogMzZweDtcbiAgICBsaW5lLWhlaWdodDogMS4yNTtcbiAgICBsZXR0ZXItc3BhY2luZzogLTAuMDNlbTtcbiAgICBjb2xvcjogdmFyKC0tZm9yZWdyb3VuZCk7XG4gICAgb3BhY2l0eTogMDtcbiAgICB3aWxsLWNoYW5nZTogdHJhbnNmb3JtO1xuXG4gICAgQGluY2x1ZGUgdXAobWQpIHtcbiAgICAgIGZvbnQtc2l6ZTogNDhweDtcbiAgICB9XG4gIH1cbn1cblxuLnRpdGxlLWxpbmUge1xuICBkaXNwbGF5OiBibG9jaztcbn1cbiIsIkB1c2UgJ3Nhc3M6bWFwJztcblxuLy8gU2FtZSBicmVha3BvaW50cyBhcyB0aGUgcmVmZXJlbmNlIChUYWlsd2luZCB2NCBkZWZhdWx0cywgbWluLXdpZHRoIG9ubHkpLlxuJGJyZWFrcG9pbnRzOiAoXG4gIHNtOiA0MHJlbSxcbiAgbWQ6IDQ4cmVtLFxuICBsZzogNjRyZW0sXG4gIHhsOiA4MHJlbSxcbik7XG5cbkBtaXhpbiB1cCgkYnApIHtcbiAgQG1lZGlhIChtaW4td2lkdGg6IG1hcC5nZXQoJGJyZWFrcG9pbnRzLCAkYnApKSB7XG4gICAgQGNvbnRlbnQ7XG4gIH1cbn1cblxuLy8gRXZlcnkgaG92ZXIgc3R5bGUgbGl2ZXMgYmVoaW5kIChob3ZlcjogaG92ZXIpIHNvIHRhcHMgbmV2ZXIgbGVhdmUgc3RpY2t5IHN0YXRlcy5cbkBtaXhpbiBjYW4taG92ZXIge1xuICBAbWVkaWEgKGhvdmVyOiBob3Zlcikge1xuICAgIEBjb250ZW50O1xuICB9XG59XG5cbkBtaXhpbiBob3ZlciB7XG4gIEBpbmNsdWRlIGNhbi1ob3ZlciB7XG4gICAgJjpob3ZlciB7XG4gICAgICBAY29udGVudDtcbiAgICB9XG4gIH1cbn1cblxuQG1peGluIGxpbmUtY2xhbXAoJGxpbmVzKSB7XG4gIGRpc3BsYXk6IC13ZWJraXQtYm94O1xuICAtd2Via2l0LWJveC1vcmllbnQ6IHZlcnRpY2FsO1xuICAtd2Via2l0LWxpbmUtY2xhbXA6ICRsaW5lcztcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ },

/***/ 1914
/*!***************************************!*\
  !*** ./src/app/shared/split-chars.ts ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   splitChars: () => (/* binding */ splitChars)
/* harmony export */ });
function charSpan(char) {
  const wrap = document.createElement('span');
  wrap.className = 'char-wrap';
  wrap.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top';
  const inner = document.createElement('span');
  inner.className = 'char';
  inner.style.display = 'inline-block';
  inner.textContent = char === ' ' ? ' ' : char;
  wrap.appendChild(inner);
  return {
    wrap,
    inner
  };
}
/**
 * Replaces the text of `line` with one masked span per character (spaces become
 * non-breaking), as the reference does for its headings. Returns the inner spans.
 *
 * With `wrapWords`, characters are grouped per word and real spaces are kept between
 * words, so a long line can still wrap at word boundaries.
 */
function splitChars(line, {
  wrapWords = false
} = {}) {
  const text = line.textContent ?? '';
  line.textContent = '';
  const chars = [];
  if (!wrapWords) {
    for (const char of Array.from(text)) {
      const {
        wrap,
        inner
      } = charSpan(char);
      line.appendChild(wrap);
      chars.push(inner);
    }
    return chars;
  }
  text.split(' ').forEach((word, index) => {
    if (index > 0) line.appendChild(document.createTextNode(' '));
    const group = document.createElement('span');
    group.style.cssText = 'display:inline-block;white-space:nowrap';
    for (const char of Array.from(word)) {
      const {
        wrap,
        inner
      } = charSpan(char);
      group.appendChild(wrap);
      chars.push(inner);
    }
    line.appendChild(group);
  });
  return chars;
}

/***/ },

/***/ 5214
/*!*************************************************!*\
  !*** ./src/app/shared/text-reveal.directive.ts ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TextRevealDirective: () => (/* binding */ TextRevealDirective)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7878);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 6124);
/* harmony import */ var _core_gsap__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../core/gsap */ 653);
/* harmony import */ var _core_media_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../core/media.service */ 6657);




/** Fades and lifts the host's children in when it scrolls into view. */
class TextRevealDirective {
  constructor(host, zone, media) {
    this.host = host;
    this.zone = zone;
    this.media = media;
    this.revealDelay = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.input)(0, /* @ts-ignore */
    ...(ngDevMode ? [{
      debugName: "revealDelay"
    }] : /* istanbul ignore next */[]));
  }
  ngAfterViewInit() {
    const children = Array.from(this.host.nativeElement.children);
    if (this.media.reducedMotion.matches) {
      _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.set(children, {
        opacity: 1,
        y: 0
      });
      return;
    }
    this.zone.runOutsideAngular(() => {
      this.ctx = _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.context(() => {
        _core_gsap__WEBPACK_IMPORTED_MODULE_3__.gsap.fromTo(children, {
          y: 30,
          opacity: 0
        }, {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.7,
          ease: 'power3.out',
          delay: this.revealDelay(),
          scrollTrigger: {
            trigger: this.host.nativeElement,
            start: 'top 80%'
          }
        });
      });
    });
  }
  ngOnDestroy() {
    this.ctx?.revert();
  }
  static {
    this.ɵfac = function TextRevealDirective_Factory(__ngFactoryType__) {
      /* @ts-ignore */
      return new (__ngFactoryType__ || TextRevealDirective)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ElementRef), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_core_media_service__WEBPACK_IMPORTED_MODULE_4__.MediaService));
    };
  }
  static {
    this.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineDirective"]({
      type: TextRevealDirective,
      selectors: [["", "appTextReveal", ""]],
      inputs: {
        revealDelay: [1, "revealDelay"]
      }
    });
  }
}

/***/ },

/***/ 4429
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/platform-browser */ 4967);
/* harmony import */ var _app_app_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app/app.component */ 92);


(0,_angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__.bootstrapApplication)(_app_app_component__WEBPACK_IMPORTED_MODULE_1__.AppComponent).catch(err => console.error(err));

/***/ }

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(4429)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map