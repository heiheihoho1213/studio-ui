import { Component, HostBinding, OnInit } from '@angular/core';

import { SuiTranslateService } from 'studio-ui';

import { StyleManagerService } from '../shared';

@Component({
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.sass'],
})
export class GalleryComponent implements OnInit {
  @HostBinding('class.gallery') hostClass = true;

  navs = [
    'breadcrumb',
    'button',
    'datepicker',
    'dropdown',
    'form',
    'icon',
    'loading',
    'menu',
    'message',
    'modal',
    'popover',
    'property',
    'search',
    'select',
    'sidenav',
    'steps',
    'tab',
    'table',
    'timepicker',
    'tooltip',
    'tree',
  ].sort();

  themeStorageKey = 'docs-theme-storage-current-key';
  themes = [
    {key: 'dark', name: 'Dark', isDefault: true},
    {key: 'light', name: 'Light'},
    {key: 'black', name: 'Black'},
  ];
  currentTheme = 'dark';

  langs = [
    'en_US',
    'zh_CN',
  ];
  currentLang: string;

  constructor(
    public translate: SuiTranslateService,
    private styleManager: StyleManagerService,
  ) {
    this.currentLang = translate.lang;
  }

  ngOnInit() {
    const themeKey = this.getStoredThemeName();
    if (themeKey && themeKey !== this.currentTheme) {
      const theme = this.themes.find((_theme) => _theme.key === themeKey);
      if (theme) {
        this.chooseTheme(theme);
      }
    }
  }

  changeLang(lang) {
    this.translate.setLocale(lang);
    this.currentLang = lang;
  }

  chooseTheme(theme) {
    this.currentTheme = theme.key;
    if (theme.isDefault) {
      this.styleManager.removeStyle('theme');
    } else {
      this.styleManager.setStyle('theme', `assets/${theme.key}.css`);
    }
    this.storeTheme(theme);
  }

  storeTheme(theme) {
    try {
      window.localStorage[this.themeStorageKey] = theme.key;
    } catch { }
  }

  getStoredThemeName(): string | null {
    try {
      return window.localStorage[this.themeStorageKey] || null;
    } catch {
      return null;
    }
  }
}
