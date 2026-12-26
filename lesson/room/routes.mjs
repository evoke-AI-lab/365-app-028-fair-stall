import { dd365Files } from '../../lib/i18n.ts'

export const design = {
  main: {
    head: 'header.studioHead',
    guide: 'a:_help',
    nav: [
      'header.studioHead nav button:nth-child(1)',
      'header.studioHead nav button:nth-child(2)',
      'header.studioHead nav button:nth-child(3)',
    ],
    save: 'a:_menu>a:_save',
    open: 'a:_menu>a:_open',
    reset: 'a:_menu>a:_reset',
    lang: 'a:_menu>a:_lang',
    files: [
      {
        action: 'a:_export',
        caption: dd365Files.main_primary_1,
      },
    ],
  },
}
