import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '2025 Website Template',
  description: 'Professional-grade, modern web template with latest technologies and AI-optimized development',
  
  // Theme configuration
  themeConfig: {
    // Site title
    siteTitle: '2025 Website Template',
    
    // Navigation - Minimal top bar, sidebar-focused
    nav: [
      { text: 'Master Plan', link: '/master-plan/' },
      { text: 'Documentation', link: '/documentation-standards/' }
    ],
    
    // Sidebar - ONE unified interface with everything organized
    sidebar: {
      '/': [
        {
          text: '🏠 Project Overview',
          items: [
            { text: 'Home', link: '/' },
            { text: 'Getting Started', link: '/getting-started/' },
            { text: 'Architecture Overview', link: '/architecture/' },
            { text: 'Tech Stack', link: '/tech-stack' }
          ]
        },
        {
          text: '📋 Master Plan',
          items: [
            { text: 'Overview', link: '/master-plan/' },
            { text: 'Phase-by-Phase Breakdown', link: '/master-plan/phases' },
            { text: 'Phase 0.5: Installation Planning', link: '/master-plan/phase-0-5-installation-planning' },
            { text: 'Phase 1: Documentation Infrastructure', link: '/master-plan/phase-1-documentation-infrastructure' },
            { text: 'Phase 1.5: Architecture', link: '/master-plan/phase-1-5-architecture' },
            { text: 'Phase 2: Development Tools', link: '/master-plan/phase-2-development-tools' },
            { text: 'Phase 3: Testing Framework', link: '/master-plan/phase-3-testing-framework' },
            { text: 'Phase 4: Nuxt Initialization', link: '/master-plan/phase-4-nuxt-initialization' },
            { text: 'Phase 5: TypeScript Build', link: '/master-plan/phase-5-typescript-build' },
            { text: 'Phase 6: Tailwind Styling', link: '/master-plan/phase-6-tailwind-styling' },
            { text: 'Phase 7: State Management', link: '/master-plan/phase-7-state-management' },
            { text: 'Phase 8: Authentication & Security', link: '/master-plan/phase-8-authentication-security' },
            { text: 'Phase 9: API & Backend', link: '/master-plan/phase-9-api-backend' },
            { text: 'Phase 10: Performance Optimization', link: '/master-plan/phase-10-performance-optimization' },
            { text: 'Phase 11: SEO & Accessibility', link: '/master-plan/phase-11-seo-accessibility' },
            { text: 'Phase 12: Internationalization', link: '/master-plan/phase-12-internationalization' },
            { text: 'Phase 13: Final Deployment', link: '/master-plan/phase-13-final-deployment' }
          ]
        },
        {
          text: '📄 Source Documents',
          items: [
            { text: 'PLAN.md (Original)', link: '/plan.md' },
            { text: 'Version Verification Summary', link: '/version-verification-summary.md' },
            { text: 'Comprehensive Audit Report', link: '/audit-reports/comprehensive-audit-report-2025' }
          ]
        },
        {
          text: '🛠️ Development',
          items: [
            { text: 'Documentation Standards', link: '/documentation-standards/' },
            { text: 'AI Execution Prompts', link: '/ai-execution-prompt/' }
          ]
        },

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
