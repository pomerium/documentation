/// <reference types="node" />
// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion
import type * as Preset from '@docusaurus/preset-classic';
import {Config} from '@docusaurus/types';
import type {Options as OpenApiPluginOptions} from 'docusaurus-plugin-openapi-docs';

const dotenv = require('dotenv');

dotenv.config();

const config: Config = {
  title: 'Pomerium',
  tagline: 'Documentation',
  url: 'https://www.pomerium.com',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  favicon: 'img/favicon.ico',
  organizationName: 'pomerium',
  projectName: 'documentation',
  trailingSlash: false,

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  themes: ['@docusaurus/theme-mermaid', 'docusaurus-theme-openapi-docs'],

  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'alternate',
        type: 'text/markdown',
        href: '/llms.txt',
        title: 'LLM-readable documentation',
      },
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'content',
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          docItemComponent: '@theme/ApiItem',
          editUrl: 'https://github.com/pomerium/documentation/tree/main',
          admonitions: {
            keywords: [
              'note',
              'tip',
              'info',
              'caution',
              'danger',
              'enterprise',
            ],
            extendDefaults: true,
          },
          versions: {
            // On a numbered release branch, override this label to that version.
            current: {
              label: 'Latest (main)',
            },
          },
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        gtag: {
          trackingID: [`${process.env.GA4}`, `${process.env.GA}`],
        },
        sitemap: {
          filename: 'docs/sitemap.xml',
          // Emit <lastmod> so Google prioritizes recrawl of changed pages.
          lastmod: 'date',
          // Keep the docs sitemap restricted to canonical docs routes.
          ignorePatterns: [
            '/',
            '/blog',
            '/blog/**',
            '/category/**',
            '/docs/examples/**',
            '/examples/**',
          ],
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'docs/img/logo.svg',
    algolia: {
      appId: process.env.ALGOLIA_APPID,
      apiKey: process.env.ALGOLIA_APIKEY, // cSpell:ignore APIKEY
      indexName: process.env.INDEX_NAME,
      contextualSearch: false,
      searchPagePath: false,
      // The index also covers non-docs www.pomerium.com pages (/learn, /blog),
      // which the docs SPA can't route; load those with a full page navigation.
      externalUrlRegex: '^https?://(?!www\\.pomerium\\.com/docs(?:[/?#]|$))',
    },
    colorMode: {
      defaultMode: 'light', // The color mode when user first visits the site. type: 'light' | 'dark' . Default is 'light'.
      respectPrefersColorScheme: true, // If true, respects the user's OS-level color scheme preference. Default is false.
    },
    languageTabs: [
      {
        highlight: 'bash',
        language: 'curl',
        logoClass: 'curl',
      },
      {
        highlight: 'python',
        language: 'python',
        logoClass: 'python',
      },
      {
        highlight: 'go',
        language: 'go',
        logoClass: 'go',
      },
      {
        highlight: 'java',
        language: 'java',
        logoClass: 'java',
        variant: 'unirest',
      },
    ],
    navbar: {
      title: '',
      logo: {
        alt: 'Pomerium Logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
        href: 'https://www.pomerium.com',
        target: '_self',
      },
      items: [
        {
          docId: 'docs',
          position: 'right',
          label: 'Documentation',
          to: '/docs/',
          activeBaseRegex: 'docs/(?!guides|reference|enterprise)',
        },
        {
          type: 'doc',
          docId: 'docs/reference',
          position: 'right',
          label: 'Reference',
          to: '/docs/reference/',
        },
        {
          type: 'docSidebar',
          sidebarId: 'guides',
          position: 'right',
          label: 'Guides',
          to: '/docs/guides/',
        },
        {
          href: 'https://github.com/pomerium/pomerium ',
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'docsVersionDropdown',
          position: 'right',
          dropdownActiveClassDisabled: true,
          dropdownItemsAfter: [
            {
              to: 'https://0-34-0.docs.pomerium.com/docs',
              label: 'Latest stable (v0.34)',
            },
            {
              to: 'https://0-33-0.docs.pomerium.com/docs',
              label: 'v0.33',
            },
            {
              type: 'html',
              value: '<hr>',
            },
            {
              to: '/docs/versions',
              label: 'All Versions',
            },
          ],
        },
      ],
    },
    footer: {
      links: [
        {
          title: 'Resources',
          items: [
            {
              label: 'Documentation',
              to: 'https://www.pomerium.com/docs/',
            },
            {
              label: 'Community',
              to: 'https://github.com/pomerium/pomerium/discussions',
            },
            {
              label: 'Guides',
              to: 'https://www.pomerium.com/docs/guides',
            },
            {
              label: 'Comparisons',
              to: 'https://www.pomerium.com/comparisons/',
            },
            {
              label: 'Integrations',
              to: 'https://www.pomerium.com/integrations/',
            },
          ],
        },
        {
          title: 'Company',
          items: [
            {
              label: 'Blog',
              to: 'https://www.pomerium.com/blog/',
            },
            {
              label: 'About',
              to: 'https://www.pomerium.com/about/',
            },
            {
              label: 'Press Kit',
              to: 'https://www.pomerium.com/press/',
            },
            {
              label: 'Careers',
              to: 'https://www.pomerium.com/careers/',
            },
          ],
        },
      ],
      logo: {
        alt: 'Pomerium Logo',
        src: 'img/logo.svg',
        href: 'https://www.pomerium.com',
        width: 161,
        height: 28,
      },
      copyright: `Copyright © ${new Date().getFullYear()} Pomerium.`,
    },
    prism: {
      theme: lightCodeTheme(),
      darkTheme: darkCodeTheme(),
      additionalLanguages: [
        'actionscript',
        'log',
        'ini',
        'json',
        'nginx',
        'rego',
        'shell-session',
        'hcl',
        'bash',
      ],
    },
    zoom: {
      selector: '.markdown :not(em) > img',
      config: {
        margin: 120,
      },
    },
  },
  stylesheets: [
    'https://fonts.googleapis.com/icon?family=Material+Icons',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/brands.min.css',
  ],
  plugins: [
    [
      require.resolve('docusaurus-gtm-plugin'),
      {
        id: process.env.GTM,
      },
    ],
    // Only the production build of `main` is indexable.
    require.resolve('./plugins/robots-txt-plugin'),
    // Generate llms.txt file for LLM consumption
    require.resolve('./plugins/llms-txt-plugin'),
    // async function customPlugin(context, opts) {
    //   return {
    //     name: 'custom-plugin',
    //     configureWebpack(config, isServer, utils, content) {
    //       return {
    //         plugins: [
    //           new webpack.DefinePlugin({
    //             // IMPORTANT: To fix debug library‘s bug
    //             // {}.DEBUG = namespaces; // SyntaxError: Unexpected token '.'
    //             'process.env.DEBUG': 'process.env.DEBUG',
    //           }),
    //         ],
    //       };
    //     },
    //   };
    // },
    [
      'docusaurus-pushfeedback',
      {
        project: 'esgee0kxds',
        buttonPosition: 'center-right',
        modalPosition: 'sidebar-right',
        buttonStyle: 'dark',
        modalTitle: 'Share your thoughts',
      },
    ],

    require.resolve('docusaurus-plugin-image-zoom'),
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'api',
        docsPluginId: 'classic',
        config: {
          api: {
            specPath:
              'https://raw.githubusercontent.com/pomerium/pomerium/main/pkg/grpc/config/config.openapi.yaml',
            outputDir: 'content/docs/api',
            sidebarOptions: {
              groupPathsBy: 'tag',
            },
          } satisfies OpenApiPluginOptions,
        },
      },
    ],
  ],
};

// The prism-react-renderer themes do not define styles for the 'shell-session'
// token types, so define our own styles for these types here.
function lightCodeTheme() {
  return {
    ...require('prism-react-renderer').themes.github,
    styles: require('prism-react-renderer').themes.github.styles.concat([
      {types: ['shell-symbol'], style: {color: '#5d36c6'}},
      {types: ['command'], style: {color: '#1c1e21'}},
      {types: ['output'], style: {color: '#133369'}},
    ]),
  };
}

function darkCodeTheme() {
  return {
    ...require('prism-react-renderer').themes.dracula,
    styles: require('prism-react-renderer').themes.dracula.styles.concat([
      {types: ['shell-symbol'], style: {color: '#c0a9ff'}},
      {types: ['output'], style: {color: '#e4e4c4'}},
    ]),
  };
}

if (!process.env.ALGOLIA_APPID) {
  delete (config.themeConfig as any).algolia;
}

if (!process.env.GA) {
  delete (config.presets as any)[0][1].googleAnalytics;
}

module.exports = config;
