import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, Signal, computed, effect, inject, signal, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SMZ_THEME_MODES, SmzDensity, SmzTheme, SmzThemeMode, SmzThemeService, smzFindToken, smzLiteralTokenValue, smzRawTokenValue } from '@ngx-smz/ui-kit';
import { smzEndUserContrastFailures, smzEndUserTouchedPairs, smzNearestPassingColor } from './end-user-contrast';
import {
  SmzEndUserThemeAllowed,
  smzApplyEndUserPreferences,
  smzEmptyEndUserPreferences,
  smzEndUserAllowed,
  smzEndUserPreferencesEmpty,
  smzEndUserScale,
  smzEndUserThemeCss,
  smzEndUserWithToken,
  smzSanitizeEndUserPreferences,
  smzValidateEndUserValue,
} from './end-user-theme.logic';
import { SmzEndUserContrastPolicy, SmzEndUserThemeConfig, SmzEndUserThemePending, SmzEndUserThemePreferences, SmzEndUserThemeResult, SmzThemeStore } from './end-user-theme.models';
import { SMZ_END_USER_THEME_ACCESS, smzEndUserThemeStorageSuffix, smzResolveEndUserThemeConfig } from './end-user-theme.providers';
import { smzCreateLocalThemeStore, smzEndUserThemeStorageKey } from './end-user-theme.store';

/** Id of the style element with the token preferences of the end user, placed after the one of the app theme. */
export const SMZ_END_USER_THEME_STYLE_ID = 'smz-theme-user';

/**
 * A setting this service forces on the app (mode, density, scale) and the value the app had before, to give it
 * back on "Restaurar padrão". A value set by someone else while forced becomes the new value to give back.
 */
class ForcedSetting<T> {
  private base: T | null = null;
  private forced: T | null = null;

  /** Returns the value to set now, or `null` when there is nothing to do. */
  public next(current: T, wanted: T | undefined): T | null {
    if (this.forced == null || current !== this.forced) this.base = current;
    if (wanted == null) {
      const back = this.forced != null && current === this.forced ? this.base : null;
      this.forced = null;

      return back != null && back !== current ? back : null;
    }
    this.forced = wanted;

    return current !== wanted ? wanted : null;
  }
}

/**
 * Appearance preferences of the end user: the reduced, claim-protected mode of the theme editor.
 *
 * The app releases a list of tokens and settings (`enableEndUserTheme({ tokens, claim, store })`); a user with the
 * claim changes only those, the result is kept in the store and applied on top of the app theme every time the
 * app starts. Nothing outside the list is ever applied, whatever the store returns.
 *
 * Token preferences are written as CSS variables in their own style element, after the app theme: the theme of
 * the app (and the draft of the theme editor) is never replaced. Mode, density and scale go through
 * `SmzThemeService`.
 */
@Injectable({ providedIn: 'root' })
export class SmzEndUserThemeService {
  public readonly config: SmzEndUserThemeConfig = smzResolveEndUserThemeConfig();
  /** What the app released. Empty when the feature is off. */
  public readonly allowed: SmzEndUserThemeAllowed = smzEndUserAllowed(this.config.enabled ? this.config.tokens : []);
  public readonly policy: SmzEndUserContrastPolicy = this.config.contrastPolicy ?? 'confirm';

  private readonly theme = inject(SmzThemeService);
  private readonly document = inject(DOCUMENT);
  private readonly store: SmzThemeStore = this.config.store ?? smzCreateLocalThemeStore(smzEndUserThemeStorageKey(smzEndUserThemeStorageSuffix(this.config)));
  private readonly access = signal(false);
  private readonly current = signal<SmzEndUserThemePreferences>(smzEmptyEndUserPreferences());
  private readonly loaded = signal(false);
  private readonly waiting = signal<SmzEndUserThemePending | null>(null);
  private readonly failed = signal(false);
  private readonly forcedMode = new ForcedSetting<SmzThemeMode>();
  private readonly forcedDensity = new ForcedSetting<SmzDensity>();
  private readonly forcedScale = new ForcedSetting<number>();
  private style: HTMLStyleElement | null = null;
  private starting: Promise<void> | null = null;

  /** `true` when the feature is on and the current user has the claim. */
  public readonly canUse: Signal<boolean> = computed(() => this.config.enabled && this.access());
  /** `true` once the store answered. */
  public readonly ready: Signal<boolean> = this.loaded.asReadonly();
  /** What the user changed. */
  public readonly preferences: Signal<SmzEndUserThemePreferences> = this.current.asReadonly();
  public readonly isCustomized: Signal<boolean> = computed(() => !smzEndUserPreferencesEmpty(this.current()));
  /** Value refused or waiting for confirmation because it breaks WCAG AA. */
  public readonly pending: Signal<SmzEndUserThemePending | null> = this.waiting.asReadonly();
  /** `true` when the last write to the store failed: the preference is applied, but will not survive a reload. */
  public readonly storeFailed: Signal<boolean> = this.failed.asReadonly();

  constructor() {
    if (!this.config.enabled) return;
    const claims = this.config.claim == null ? [] : typeof this.config.claim === 'string' ? [this.config.claim] : [...this.config.claim];
    if (claims.length === 0) this.access.set(true);
    else inject(SMZ_END_USER_THEME_ACCESS)(claims).pipe(takeUntilDestroyed()).subscribe((allowed) => this.access.set(allowed === true));

    effect(() => {
      const theme = this.theme.theme();
      const mode = this.theme.mode();
      const preferences = this.canUse() && this.loaded() ? this.current() : null;
      untracked(() => this.apply(theme, mode, preferences));
    });
    inject(DestroyRef).onDestroy(() => this.style?.remove());
  }

  /** Reads the store once and applies what it has. Called when the app starts; safe to call again. */
  public start(): Promise<void> {
    if (!this.config.enabled) return Promise.resolve();
    this.starting ??= this.store.load().then((raw) => raw, () => null).then((raw) => {
      this.current.set(smzSanitizeEndUserPreferences(raw, this.allowed));
      this.loaded.set(true);
    });

    return this.starting;
  }

  /** Raw value of a token in effect: the preference of the user, or the value of the app theme. */
  public value(path: string, mode: SmzThemeMode = this.theme.mode()): string {
    const own = this.current().overrides[path]?.[mode];
    if (own != null) return own;
    const item = smzFindToken(path);

    return item == null ? '' : smzRawTokenValue(this.theme.theme(), item, mode);
  }

  /** Literal value (references resolved) a raw value would have for a token: the colour of a swatch. */
  public literal(path: string, value: string, mode: SmzThemeMode = this.theme.mode()): string {
    return smzLiteralTokenValue(this.candidate(smzEndUserWithToken(smzEmptyEndUserPreferences(), path, value, [mode])), path, mode);
  }

  /**
   * Sets a released token in the mode on screen (a primitive, which has no modes, in both). The other mode keeps
   * its value, so a colour picked in light does not break dark. A value that leaves a text and background pair
   * below WCAG AA is not applied: it goes to `pending`, to be confirmed (policy `confirm`), replaced by the
   * suggested tone or cancelled.
   */
  public setToken(path: string, value: string): SmzEndUserThemeResult {
    if (!this.canUse()) return { status: 'rejected', message: 'As preferências de aparência não estão disponíveis.' };
    const message = smzValidateEndUserValue(path, value, this.allowed);
    if (message != null) return { status: 'rejected', message };
    const text = value.trim();
    const modes: SmzThemeMode[] = smzFindToken(path)?.layer === 'primitive' ? [...SMZ_THEME_MODES] : [this.theme.mode()];
    const next = smzEndUserWithToken(this.current(), path, text, modes);
    const base = this.theme.theme();
    const after = this.candidate(next);
    const failures = smzEndUserContrastFailures(base, after, modes);
    if (failures.length === 0) {
      this.commit(next);

      return { status: 'applied' };
    }
    const failure = failures[0];
    const color = smzLiteralTokenValue(after, path, failure.mode);
    const touched = smzEndUserTouchedPairs(base, after, modes);
    const passes = (tone: string): boolean => smzEndUserContrastFailures(base, this.candidate(smzEndUserWithToken(this.current(), path, tone, modes)), modes, touched).length === 0;
    const pending: SmzEndUserThemePending = { path, value: text, modes, color, failure, fix: smzFindToken(path)?.$type === 'color' ? smzNearestPassingColor(color, passes) : null, policy: this.policy };
    this.waiting.set(pending);

    return { status: 'contrast', pending };
  }

  /** Applies the pending value anyway. Only under the `confirm` policy. */
  public confirmPending(): void {
    const pending = this.waiting();
    if (pending == null || pending.policy !== 'confirm') return;
    this.commit(smzEndUserWithToken(this.current(), pending.path, pending.value, pending.modes));
  }

  /** Applies the suggested tone in place of the pending value. */
  public acceptFix(): void {
    const pending = this.waiting();
    if (pending?.fix == null) return;
    this.commit(smzEndUserWithToken(this.current(), pending.path, pending.fix, pending.modes));
  }

  public cancelPending(): void {
    this.waiting.set(null);
  }

  public setMode(mode: SmzThemeMode): void {
    if (this.canUse() && this.allowed.settings.has('mode') && SMZ_THEME_MODES.includes(mode)) this.commit({ ...this.current(), mode });
  }

  public setDensity(density: SmzDensity): void {
    if (this.canUse() && this.allowed.settings.has('density')) this.commit({ ...this.current(), density });
  }

  /** Ignores a scale outside the range offered to the end user (`SMZ_END_USER_SCALE`). */
  public setScale(scale: number): void {
    const value = smzEndUserScale(scale);
    if (this.canUse() && this.allowed.settings.has('scale') && value != null) this.commit({ ...this.current(), scale: value });
  }

  /** Back to the theme of the app: drops every preference and clears the store. */
  public restoreDefault(): Promise<void> {
    this.waiting.set(null);
    this.current.set(smzEmptyEndUserPreferences());
    this.failed.set(false);

    return this.store.clear().catch(() => {
      this.failed.set(true);
    });
  }

  /** The app theme with the given preferences on top, to resolve values and to measure contrast. */
  private candidate(preferences: SmzEndUserThemePreferences): SmzTheme {
    return smzApplyEndUserPreferences(this.theme.theme(), preferences);
  }

  private commit(next: SmzEndUserThemePreferences): void {
    this.waiting.set(null);
    this.current.set(next);
    this.store.save(next).then(
      () => this.failed.set(false),
      () => this.failed.set(true),
    );
  }

  /** Brings the page to the given preferences (`null`: none, the user lost the claim or nothing is loaded yet). */
  private apply(theme: SmzTheme, mode: SmzThemeMode, preferences: SmzEndUserThemePreferences | null): void {
    const css = preferences == null ? '' : smzEndUserThemeCss(theme, preferences);
    if (css !== '' || this.style != null) {
      const style = this.styleElement();
      if (style.textContent !== css) style.textContent = css;
      // Last in <head>, so it wins over the style sheet of the app theme whenever that one is created.
      if (css !== '' && style !== this.document.head.lastElementChild) this.document.head.appendChild(style);
    }
    const nextMode = this.forcedMode.next(mode, preferences?.mode);
    if (nextMode != null) this.theme.setMode(nextMode);
    const density = this.forcedDensity.next(theme.density, preferences?.density);
    const scale = this.forcedScale.next(theme.base.scale, preferences?.scale);
    if (density != null && scale != null) this.theme.patch({ density, base: { scale } });
    else if (density != null) this.theme.setDensity(density);
    else if (scale != null) this.theme.setScale(scale);
  }

  private styleElement(): HTMLStyleElement {
    if (this.style == null) {
      this.style = this.document.createElement('style');
      this.style.id = SMZ_END_USER_THEME_STYLE_ID;
      this.document.head.appendChild(this.style);
    }

    return this.style;
  }
}
