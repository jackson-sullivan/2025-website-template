import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '2025 Website Template',
  description: 'Professional-grade, modern web template with latest technologies and AI-optimized development',
  
  // Theme configuration
  themeConfig: {
    // Site title
    siteTitle: '2025 Website Template',
    
    // Navigation
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Getting Started', link: '/getting-started/' },
      { text: 'Architecture', link: '/architecture/' },
      { text: 'Documentation Standards', link: '/documentation-standards/' },
      { text: 'AI Development', link: '/ai-execution-prompt/' }
    ],
    
    // Sidebar
    sidebar: {
      '/getting-started/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/getting-started/' }
          ]
        }
      ],
      '/architecture/': [
        {
          text: 'Architecture',
          items: [
            { text: 'Overview', link: '/architecture/' }
          ]
        }
      ],
      '/documentation-standards/': [
        {
          text: 'Documentation Standards',
          items: [
            { text: 'Overview', link: '/documentation-standards/' }
          ]
        }
      ],
      '/ai-execution-prompt/': [
        {
          text: 'AI Development',
          items: [
            { text: 'AI Execution Prompt', link: '/ai-execution-prompt/' }
          ]
        }
      ]
    },
    
    // Social links
    socialLinks: [
      { icon: 'github', link: 'https://github.com/yourusername/2025-website-template' }
    ],
    
    // Footer
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2025-present Your Name'
    },
    
    // Search
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: 'Search documentation...',
                buttonAriaLabel: 'Search documentation'
              },
              modal: {
                noResultsText: 'No results for',
                resetButtonTitle: 'Clear search',
                footer: {
                  selectText: 'to select',
                  navigateText: 'to navigate',
                  closeText: 'to close'
                }
              }
            }
          }
        }
      }
    },
    
    // Dark mode
    darkModeSwitchLabel: 'Appearance',
    darkModeSwitchTitle: 'Switch to dark theme',
    
    // Edit link
    editLink: {
      pattern: 'https://github.com/yourusername/2025-website-template/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },
    
    // Last updated
    lastUpdated: true,
    
    // Logo
    logo: '/logo.png',
    
    // Head
    head: [
      ['link', { rel: 'icon', href: '/favicon.ico' }],
      ['meta', { name: 'theme-color', content: '#646cff' }],
      ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
      ['meta', { name: 'description', content: 'Professional-grade, modern web template with latest technologies and AI-optimized development' }],
      ['meta', { name: 'keywords', content: 'website template, nuxt, vue, typescript, tailwind, 2025' }],
      ['meta', { property: 'og:title', content: '2025 Website Template' }],
      ['meta', { property: 'og:description', content: 'Professional-grade, modern web template with latest technologies and AI-optimized development' }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:url', content: 'https://yourdomain.com' }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:title', content: '2025 Website Template' }],
      ['meta', { name: 'twitter:description', content: 'Professional-grade, modern web template with latest technologies and AI-optimized development' }]
    ]
  },
  
  // Markdown configuration
  markdown: {
    theme: 'material-theme-palenight',
    lineNumbers: true,
    toc: { level: [1, 2, 3] },
    anchor: {
      permalink: 'anchor',
      permalinkBefore: true,
      permalinkSymbol: '§'
    }
  },
  
  // Build configuration
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vue': ['vue'],
          'nuxt': ['nuxt'],
          'tailwind': ['tailwindcss']
        }
      }
    }
  },
  
  // Development server
  server: {
    port: 5173,
    open: true
  },
  
  // Build output
  outDir: '../dist',
  
  // Base URL
  base: '/',
  
  // Language
  lang: 'en-US',
  
  // Locales
  locales: {
    root: {
      label: 'English',
      lang: 'en'
    }
  },
  
  // Sitemap
  sitemap: {
    hostname: 'https://yourdomain.com'
  },
  
  // RSS
  rss: {
    title: '2025 Website Template',
    description: 'Professional-grade, modern web template with latest technologies and AI-optimized development',
    site_url: 'https://yourdomain.com',
    feed_url: 'https://yourdomain.com/rss.xml',
    image_url: 'https://yourdomain.com/logo.png',
    copyright: 'Copyright © 2025-present Your Name'
  }
})
