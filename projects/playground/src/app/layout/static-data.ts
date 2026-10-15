import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export const INITIAL_SIDEBAR: SmzUiMenuItem[] = [
    {
        label: 'Home',
        items: [
            { label: 'Dashboard', icon: 'fa-solid fa-fw fa-house', routerLink: ['/'] },
            { label: 'Page 1', icon: 'fa-solid fa-fw fa-house', routerLink: ['/page-1'] },
            { label: 'Page 2', icon: 'fa-solid fa-fw fa-house', routerLink: ['/page-2'] },
        ]
    },
    {
        label: 'UI Components',
        items: [
            { label: 'Form Layout', icon: 'fa-solid fa-fw fa-id-card', routerLink: ['/uikit/formlayout'] },
            { label: 'Input', icon: 'fa-solid fa-fw fa-square-check', routerLink: ['/uikit/input'] },
            { label: 'Button', icon: 'fa-solid fa-fw fa-mobile-screen', class: 'rotated-icon', routerLink: ['/uikit/button'] },
            { label: 'Table', icon: 'fa-solid fa-fw fa-table', routerLink: ['/uikit/table'] },
            { label: 'List', icon: 'fa-solid fa-fw fa-list', routerLink: ['/uikit/list'] },
        ]
    },
    {
        label: 'Pages',
        icon: 'fa-solid fa-fw fa-briefcase',
        routerLink: ['/pages'],
        items: [
            {
                label: 'Landing',
                icon: 'fa-solid fa-fw fa-globe',
                routerLink: ['/landing']
            },
            {
                label: 'Auth',
                icon: 'fa-solid fa-fw fa-user',
                items: [
                    {
                        label: 'Login',
                        icon: 'fa-solid fa-fw fa-right-to-bracket',
                        routerLink: ['/auth/login']
                    },
                    {
                        label: 'Error',
                        icon: 'fa-solid fa-fw fa-circle-xmark',
                        routerLink: ['/auth/error']
                    },
                    {
                        label: 'Access Denied',
                        icon: 'fa-solid fa-fw fa-lock',
                        routerLink: ['/auth/access']
                    }
                ]
            },
            {
                label: 'Not Found',
                icon: 'fa-solid fa-fw fa-circle-exclamation',
                routerLink: ['/pages/notfound']
            },
        ]
    },
    {
        label: 'Hierarchy',
        items: [
            {
                label: 'Submenu 1',
                icon: 'fa-solid fa-fw fa-bookmark',
                items: [
                    {
                        label: 'Submenu 1.1',
                        icon: 'fa-solid fa-fw fa-bookmark',
                        items: [
                            { label: 'Submenu 1.1.1', icon: 'fa-solid fa-fw fa-bookmark' },
                            { label: 'Submenu 1.1.2', icon: 'fa-solid fa-fw fa-bookmark' },
                            { label: 'Submenu 1.1.3', icon: 'fa-solid fa-fw fa-bookmark' }
                        ]
                    },
                    {
                        label: 'Submenu 1.2',
                        icon: 'fa-solid fa-fw fa-bookmark',
                        items: [{ label: 'Submenu 1.2.1', icon: 'fa-solid fa-fw fa-bookmark' }]
                    }
                ]
            }
        ]
    }
]


export const INITIAL_SIDEBAR_2: SmzUiMenuItem[] = [
    {
        label: 'Home',
        items: [{ label: 'Dashboard', icon: 'fa-solid fa-fw fa-house', routerLink: ['/'] }]
    },
    {
        label: 'UI Components',
        items: [
            { label: 'Form Layout', icon: 'fa-solid fa-fw fa-id-card', routerLink: ['/uikit/formlayout'] },
            { label: 'Input', icon: 'fa-solid fa-fw fa-square-check', routerLink: ['/uikit/input'] },
            { label: 'Button', icon: 'fa-solid fa-fw fa-mobile-screen', class: 'rotated-icon', routerLink: ['/uikit/button'] },
            { label: 'Table', icon: 'fa-solid fa-fw fa-table', routerLink: ['/uikit/table'] },
            { label: 'List', icon: 'fa-solid fa-fw fa-list', routerLink: ['/uikit/list'] },
            { label: 'Tree', icon: 'fa-solid fa-fw fa-share-nodes', routerLink: ['/uikit/tree'] },
            { label: 'Panel', icon: 'fa-solid fa-fw fa-tablet-screen-button', routerLink: ['/uikit/panel'] },
            { label: 'Overlay', icon: 'fa-solid fa-fw fa-clone', routerLink: ['/uikit/overlay'] },
            { label: 'Media', icon: 'fa-solid fa-fw fa-image', routerLink: ['/uikit/media'] },
            { label: 'Menu', icon: 'fa-solid fa-fw fa-bars', routerLink: ['/uikit/menu'] },
            { label: 'Message', icon: 'fa-solid fa-fw fa-comment', routerLink: ['/uikit/message'] },
            { label: 'File', icon: 'fa-solid fa-fw fa-file', routerLink: ['/uikit/file'] },
            { label: 'Chart', icon: 'fa-solid fa-fw fa-chart-column', routerLink: ['/uikit/charts'] },
            { label: 'Timeline', icon: 'fa-solid fa-fw fa-calendar', routerLink: ['/uikit/timeline'] },
            { label: 'Misc', icon: 'fa-solid fa-fw fa-circle', routerLink: ['/uikit/misc'] }
        ]
    },
    {
        label: 'Pages',
        icon: 'fa-solid fa-fw fa-briefcase',
        routerLink: ['/pages'],
        items: [
            {
                label: 'Landing',
                icon: 'fa-solid fa-fw fa-globe',
                routerLink: ['/landing']
            },
            {
                label: 'Auth',
                icon: 'fa-solid fa-fw fa-user',
                items: [
                    {
                        label: 'Login',
                        icon: 'fa-solid fa-fw fa-right-to-bracket',
                        routerLink: ['/auth/login']
                    },
                    {
                        label: 'Error',
                        icon: 'fa-solid fa-fw fa-circle-xmark',
                        routerLink: ['/auth/error']
                    },
                    {
                        label: 'Access Denied',
                        icon: 'fa-solid fa-fw fa-lock',
                        routerLink: ['/auth/access']
                    }
                ]
            },
            {
                label: 'Crud',
                icon: 'fa-solid fa-fw fa-pencil',
                routerLink: ['/pages/crud']
            },
            {
                label: 'Not Found',
                icon: 'fa-solid fa-fw fa-circle-exclamation',
                routerLink: ['/pages/notfound']
            },
            {
                label: 'Empty',
                icon: 'fa-solid fa-fw fa-circle',
                routerLink: ['/pages/empty']
            }
        ]
    },
    {
        label: 'Hierarchy',
        items: [
            {
                label: 'Submenu 1',
                icon: 'fa-solid fa-fw fa-bookmark',
                items: [
                    {
                        label: 'Submenu 1.1',
                        icon: 'fa-solid fa-fw fa-bookmark',
                        items: [
                            { label: 'Submenu 1.1.1', icon: 'fa-solid fa-fw fa-bookmark' },
                            { label: 'Submenu 1.1.2', icon: 'fa-solid fa-fw fa-bookmark' },
                            { label: 'Submenu 1.1.3', icon: 'fa-solid fa-fw fa-bookmark' }
                        ]
                    },
                    {
                        label: 'Submenu 1.2',
                        icon: 'fa-solid fa-fw fa-bookmark',
                        items: [{ label: 'Submenu 1.2.1', icon: 'fa-solid fa-fw fa-bookmark' }]
                    }
                ]
            },
            {
                label: 'Submenu 2',
                icon: 'fa-solid fa-fw fa-bookmark',
                items: [
                    {
                        label: 'Submenu 2.1',
                        icon: 'fa-solid fa-fw fa-bookmark',
                        items: [
                            { label: 'Submenu 2.1.1', icon: 'fa-solid fa-fw fa-bookmark' },
                            { label: 'Submenu 2.1.2', icon: 'fa-solid fa-fw fa-bookmark' }
                        ]
                    },
                    {
                        label: 'Submenu 2.2',
                        icon: 'fa-solid fa-fw fa-bookmark',
                        items: [{ label: 'Submenu 2.2.1', icon: 'fa-solid fa-fw fa-bookmark' }]
                    }
                ]
            }
        ]
    },
    {
        label: 'Get Started',
        items: [
            {
                label: 'Documentation',
                icon: 'fa-solid fa-fw fa-book',
                routerLink: ['/documentation']
            },
            {
                label: 'View Source',
                icon: 'fa-solid fa-fw fa-github',
                url: 'https://github.com/primefaces/sakai-ng',
                target: '_blank'
            }
        ]
    }
]