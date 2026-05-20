import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
    //A list of all locales that are supported
    locales: ['en-UK', 'pl-PL'],
    defaultLocale: 'en-UK',
    pathnames: {
        '/': '/',
        '/services': {
            'pl-PL': "/uslugi"
        }
        ,
        '/about': {
            'pl-PL': "/o-nas"
        }
        ,
        '/contact': {
            'pl-PL': "/kontakt"
        }
        ,
        '/blog': {
            'pl-PL': "/blog"
        }
        ,
        '/portfolio': {
            'pl-PL': "/portfolio"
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
