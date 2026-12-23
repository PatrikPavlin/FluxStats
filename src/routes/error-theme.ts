import { DEFAULT_THEME, themes, type Theme, type ThemeName } from '@/themes';

/** Validation failures can contain any string, including inherited object properties. */
export function errorCardTheme(name: string | undefined): Theme {
  return name !== undefined && Object.hasOwn(themes, name)
    ? themes[name as ThemeName]
    : themes[DEFAULT_THEME];
}
