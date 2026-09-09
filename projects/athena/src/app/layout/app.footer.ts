import { signal, WritableSignal } from '@angular/core';
import { Footer } from '@ngx-smz/layout';

export const appFooter: WritableSignal<Footer> = signal<Footer>({
    leftLogoPath: {
        light: 'assets/layout/app/horizontal-light.svg',
        dark: 'assets/layout/app/horizontal-dark.svg'
    },
    rightLogoPath: {
        light: 'assets/layout/company/TecgrafAzulHorizontal.svg',
        dark: 'assets/layout/company/TecgrafBrancoHorizontal.svg'
    },
    version: '(2.131.0)',
    copyright: 'Tecgraf PUC-Rio | Petrobras'
})