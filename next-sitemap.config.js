/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.oguzhanozenc.com",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  sitemapSize: 7000,
  exclude: ["/opengraph-image", "/studio", "/studio/*"],
  additionalPaths: async (config) => [await config.transform(config, "/blog")],
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/", disallow: "/studio" }],
  },
};
