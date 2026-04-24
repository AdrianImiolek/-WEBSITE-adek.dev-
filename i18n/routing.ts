import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
    //A list of all locales that are supported
    locales: ['en-UK', 'pl-PL'],
    defaultLocale: 'en-UK',
    pathnames: {
        '/': '/',
        '/home' : '/home',
        '/services': {
            'pl-PL': "/usługi"
        }
        ,
        '/about': {
            'pl-PL': "/o-mnie"
        }
        ,
        '/contact': {
            'pl-PL': "/kontakt"
        }
    },
    localePrefix: {
        mode: 'always',
        prefixes: {
            'en-UK': '/en',
            'pl-PL': '/pl'
        }
    }
})
