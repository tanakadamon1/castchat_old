export interface SEOConfig {
  title?: string
  description?: string
  keywords?: string[]
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
  ogUrl?: string
  twitterCard?: 'summary' | 'summary_large_image'
  twitterTitle?: string
  twitterDescription?: string
  twitterImage?: string
  canonicalUrl?: string
}

export function useSEO(config: SEOConfig = {}) {
  const defaultConfig = {
    title: 'castChat - VRChatキャスト募集',
    description: 'VRChatでのキャスト募集・参加者募集を効率的に行えるプラットフォーム。写真撮影、動画制作、イベント開催などの企画に最適なキャストを見つけよう。',
    keywords: ['VRChat', 'キャスト募集', 'VR', 'バーチャル', '写真撮影', '動画制作', 'イベント', '募集', '参加者'],
    ogTitle: config.title || 'castChat - VRChatキャスト募集',
    ogDescription: config.description || 'VRChatでのキャスト募集・参加者募集を効率的に行えるプラットフォーム',
    ogImage: config.ogImage || '/og-image.png',
    ogUrl: config.ogUrl || 'https://castchat.jp',
    twitterCard: config.twitterCard || 'summary_large_image',
    twitterTitle: config.twitterTitle || config.title || 'castChat - VRChatキャスト募集',
    twitterDescription: config.twitterDescription || config.description || 'VRChatでのキャスト募集・参加者募集プラットフォーム',
    twitterImage: config.twitterImage || config.ogImage || '/og-image.png',
  }

  const finalConfig = { ...defaultConfig, ...config }

  // Direct DOM manipulation to avoid circular references
  if (typeof document !== 'undefined') {
    // Set title
    document.title = finalConfig.title || 'castChat'

    // Helper function to set or update meta tag
    const setMetaTag = (selector: string, content: string) => {
      let meta = document.querySelector(selector) as HTMLMetaElement
      if (!meta) {
        meta = document.createElement('meta')
        if (selector.includes('[name=')) {
          meta.name = selector.match(/name="([^"]+)"/)?.[1] || ''
        } else if (selector.includes('[property=')) {
          meta.setAttribute('property', selector.match(/property="([^"]+)"/)?.[1] || '')
        }
        document.head.appendChild(meta)
      }
      meta.content = content
    }

    // Set meta tags
    setMetaTag('meta[name="description"]', finalConfig.description || '')
    setMetaTag('meta[name="keywords"]', finalConfig.keywords?.join(', ') || '')
    
    // Open Graph
    setMetaTag('meta[property="og:title"]', finalConfig.ogTitle || '')
    setMetaTag('meta[property="og:description"]', finalConfig.ogDescription || '')
    setMetaTag('meta[property="og:image"]', finalConfig.ogImage || '')
    setMetaTag('meta[property="og:url"]', finalConfig.ogUrl || '')
    setMetaTag('meta[property="og:type"]', 'website')
    setMetaTag('meta[property="og:site_name"]', 'castChat')
    
    // Twitter Card
    setMetaTag('meta[name="twitter:card"]', finalConfig.twitterCard || '')
    setMetaTag('meta[name="twitter:title"]', finalConfig.twitterTitle || '')
    setMetaTag('meta[name="twitter:description"]', finalConfig.twitterDescription || '')
    setMetaTag('meta[name="twitter:image"]', finalConfig.twitterImage || '')

    // Canonical URL
    if (finalConfig.canonicalUrl) {
      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.appendChild(canonical)
      }
      canonical.href = finalConfig.canonicalUrl
    }
  }

  return {
    // Return empty object for compatibility
  }
}