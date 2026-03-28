/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://neuromarket.vercel.app',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: [
    '/api/*',
    '/admin/*',
    '/dashboard/*',
    '/demo/*'
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/dashboard/']
      }
    ],
    additionalSitemaps: [
      `${process.env.NEXT_PUBLIC_APP_URL || 'https://neuromarket.vercel.app'}/sitemap.xml`
    ]
  },
  transform: async (config, path) => {
    // Custom priority and changefreq for different pages
    const customConfig = {
      '/': { priority: 1.0, changefreq: 'daily' },
      '/marketplace': { priority: 0.9, changefreq: 'hourly' },
      '/models/*': { priority: 0.8, changefreq: 'weekly' },
      '/upload': { priority: 0.7, changefreq: 'monthly' }
    };

    const matchedConfig = Object.entries(customConfig).find(([pattern]) => 
      path.match(pattern.replace('*', '.*'))
    );

    return {
      loc: path,
      changefreq: matchedConfig?.[1]?.changefreq || 'weekly',
      priority: matchedConfig?.[1]?.priority || 0.5,
      lastmod: new Date().toISOString()
    };
  }
};