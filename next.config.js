/** @type {import('next').NextConfig} */

// The interactive visuals are published from the substack branch to GitHub
// Pages. Readers arriving from the newsletter should see a Cork To Table
// address rather than a github.io one, so each visual is given a short,
// branded URL here. Netlify serves the GitHub Pages file behind the scenes
// and the reader's address bar keeps saying corktotable.co.
//
// To add a visual later: copy a line and change the two names.
const VISUALS = {
  // Piece 1 — Every Wine Has Its Moment
  'occasion-shift': 'visual_occasion_shift',
  'instagram': 'visual_instagram',
  'seasonal-instinct': 'visual_seasonal_instinct',
  'colour-shift': 'visual_oiv_colour_shift',
  'reddit-voices': 'visual_reddit_voices',

  // Piece 2 — The Reward For Curiosity
  'palate-arc': 'visual_palate_arc',
  'price-quality': 'visual_price_quality',
  'curiosity-ladder': 'visual_curiosity_ladder',
  'story-over-status': 'visual_story_over_status',
  'where-value-lives': 'visual_where_value_lives',

  // Short 01 — The Burgundy Name Premium
  'name-premium': 'visual_name_premium',
  'price-ladder': 'visual_price_ladder',

  // Short 02: The unfinished bottle
  'holiday-search-relay': 'visual_holiday_search_relay',
  'fridge-life': 'visual_fridge_life',
}

const VISUALS_HOST = 'https://rmod04.github.io/WineResearch'

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },

  // Old pages taken out of the menu in 2026. Anyone with an old link is
  // sent to the page that replaced it. Permanent, so search engines update too.
  async redirects() {
    return [
      { source: '/my-world', destination: '/stories-and-trends', permanent: true },
      { source: '/travel-planning', destination: '/wine-tourism', permanent: true },
    ]
  },

  async rewrites() {
    return [
      // Guest survey (Experience sweet-spot study, Jan 2027). The page is a
      // single self-contained file in public/survey.html; this gives it the
      // short address corktotable.co/survey. Wave links add ?w=1, ?w=2, ?w=3.
      {
        source: '/survey',
        destination: '/survey.html',
      },
      // Pretty names, e.g. /visuals/palate-arc
      ...Object.entries(VISUALS).map(([slug, file]) => ({
        source: `/visuals/${slug}`,
        destination: `${VISUALS_HOST}/${file}.html`,
      })),
      // Fallback: the raw filename still works, e.g. /visuals/visual_palate_arc.html
      {
        source: '/visuals/:path*',
        destination: `${VISUALS_HOST}/:path*`,
      },
    ]
  },
}

module.exports = nextConfig
