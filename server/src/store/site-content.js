import fs from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { getStore } from '@netlify/blobs'
import { shouldUseNetlifyBlobs } from './persistence.js'

const dataDir = process.env.DATA_DIR || path.join(tmpdir(), 'pahaditokri-data')
const contentFile = path.join(dataDir, 'site-content.json')
const useNetlifyBlobs = shouldUseNetlifyBlobs()
const blobStoreName = 'pahaditokri-content'
const blobKey = 'site-content'

export const defaultSiteContent = {
  brandName: 'PahadiKiltu',
  footerText: 'Freshness Delivered Daily.',
  whatsappNumber: '917018777497',
  whatsappDefaultMessage: 'Hello PahadiKiltu, I have a question.',
  instagramUrl: '',
  facebookUrl: '',
  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Our Story', path: '/our-story' },
    { label: 'Blog', path: '/blog' },
    { label: 'Farm Stories', path: '/farm' },
    { label: 'Products', path: '/products' },
    { label: 'Cart', path: '/cart' },
    { label: 'Contact Us', path: '/contact-us' },
  ],
  home: {
    eyebrow: 'Taste · Tradition · Himachal',
    title: 'The Goodness of Himachal, Delivered to Your Doorstep.',
    description: 'Explore fresh mountain produce, traditional foods and authentic Pahadi clothing.',
    assurance: 'A little piece of Himachal in every purchase.',
    origin: 'Based in Karal, Kotkhai, Shimla, Himachal Pradesh',
  },
  about: {
    eyebrow: 'From The Pahadi Himalayas',
    title: 'About PahadiKiltu',
    paragraphs: [
      'Welcome to PahadiKiltu, where we bring you the purest, freshest, and most authentic flavors of the Pahadi Himalayas - straight from our farms to your home.',
      'No middlemen, no compromises - just farm-fresh goodness, handpicked and sun-dried the traditional way.',
      'Taste the Himalayas. Eat pure, live healthy.',
    ],
    highlights: [
      { title: 'Pure Mountain Produce', description: 'Naturally grown in clean Himalayan air with no unnecessary chemical exposure.', imageTarget: 'storefront:about-mountain-produce', fallback: 'https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Traditional Sun-Dried Method', description: 'We preserve freshness and nutrition through time-tested drying practices.', imageTarget: 'storefront:about-sun-dried', fallback: 'https://images.unsplash.com/photo-1615485925763-86786288908d?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Sustainably Sourced', description: 'Every harvest supports local growers and responsible farming ecosystems.', imageTarget: 'storefront:about-sustainable', fallback: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80' },
    ],
  },
  story: {
    title: 'Our Story – PahadiKiltu',
    subtitle: 'Bringing the Taste, Tradition and Treasures of Himachal Closer to You',
    introduction: [
      'Every mountain has a story, and every tradition has a taste. PahadiKiltu was created with a simple thought — to bring the richness of Himachal Pradesh to your doorstep.',
      'Inspired by the beauty of the mountains and the warmth of Pahadi culture, PahadiKiltu is a place where nature, tradition, and everyday essentials come together.',
    ],
    meaningTitle: 'The Meaning Behind PahadiKiltu',
    meaning: [
      'A Kiltu is a traditional Himachali carrying basket, used to carry fruits, vegetables, and other essentials from one place to another. It represents the hardworking spirit, simplicity, and connection with nature that define mountain life.',
      'Inspired by this traditional basket, we chose the name PahadiKiltu to carry the flavours, culture, and heritage of Himachal into modern homes.',
    ],
    offeringsTitle: 'What We Bring to You',
    offeringsIntroduction: 'We bring together a carefully selected range of products inspired by the Himalayan lifestyle:',
    offerings: [
      { title: 'Fresh Fruits', description: 'Enjoy the natural goodness of seasonal fruits.' },
      { title: 'Dry Fruits', description: 'A delicious collection of nutritious nuts and dried fruits.' },
      { title: 'Grains & Pulses', description: 'Everyday essentials for wholesome meals.' },
      { title: 'Traditional Pahadi Food', description: 'Discover the unique flavours of Himachal.' },
      { title: 'Traditional Clothing', description: 'Explore clothing inspired by the colours, designs, and cultural heritage of the mountains.' },
    ],
    visionTitle: 'Our Vision',
    vision: [
      'We want to make the treasures of Himachal more accessible while celebrating the traditions and products that make our region special.',
      'Our vision is to create a platform that connects customers with the flavours, lifestyle, and cultural identity of the mountains.',
    ],
    moreTitle: 'More Than Just Shopping',
    more: [
      'PahadiKiltu is not just an online store. It is an effort to celebrate our roots, support appreciation for traditional products, and share a little piece of Himachal with every customer.',
      'Whether it is the taste of mountain produce, the comfort of traditional food, or the beauty of Pahadi clothing, we want every product to tell a story.',
    ],
    closing: 'Carrying the Spirit of the Mountains, One Kiltu at a Time!',
    tagline: 'PahadiKiltu – Taste Tradition. Feel the Mountains.',
  },
  blog: {
    title: 'The Pahadi Journal',
    subtitle: 'Stories, Flavours & Traditions from the Himalayas',
    welcome: 'Welcome to the PahadiKiltu Blog — your little corner of the mountains!',
    introduction: [
      'Explore the flavours of Himachal, learn about traditional Pahadi food, discover the goodness of seasonal fruits and grains, and get inspired by the beautiful clothing and traditions of our hills.',
      'From the farms and orchards to traditional kitchens and mountain homes, every story brings you closer to the Himalayan way of life.',
    ],
    callout: 'Discover. Learn. Celebrate Pahadi Culture.',
    storiesTitle: 'Explore Our Stories',
    stories: [
      { title: 'The Taste of Himachal: Traditional Foods You Must Try', description: 'Discover the delicious world of Himachali cuisine, from Siddu and Madra to Babru and other traditional dishes. Learn about the ingredients, flavours, and food traditions that make Himachal special.', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Traditional food served for a meal' },
      { title: 'Kinnauri Rajma: A Taste of the Mountains', description: 'Explore the unique appeal of Kinnauri Rajma, its place in traditional mountain meals, and delicious ways to prepare this popular Pahadi pulse.', image: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e1?auto=format&fit=crop&w=1200&q=85', imageAlt: 'A wholesome bowl of food' },
      { title: 'From Himalayan Orchards: The Goodness of Fresh Fruits', description: 'Discover the fruits associated with Himachal’s beautiful orchards, including apples, cherries, plums, apricots, and more. Learn about seasonal varieties and ways to enjoy them.', image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=1200&q=85', imageAlt: 'A colorful selection of fresh fruit' },
      { title: 'Dry Fruits: Small Bites, Big Goodness', description: 'Get to know almonds, walnuts, apricot kernels, and other dry fruits. Explore their nutritional value and simple ways to include them in your everyday diet.', image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Assorted nuts and dry fruits' },
      { title: 'The Traditional Himachali Kiltu: A Basket Full of Heritage', description: 'Learn about the traditional Kiltu, its everyday use in mountain life, and why this simple basket inspired the name of PahadiKiltu.', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85', imageAlt: 'A green mountain landscape' },
      { title: 'The Beauty of Himachali Traditional Clothing', description: 'Discover the colourful world of Pahadi clothing, traditional caps, shawls, patterns, and regional styles that reflect the cultural identity of Himachal Pradesh.', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Traditional clothing and textile patterns' },
      { title: 'Grains and Pulses: The Foundation of Pahadi Food', description: 'Explore the grains and pulses used in traditional mountain kitchens and learn how they contribute to wholesome everyday meals.', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Golden grain field' },
    ],
    promiseTitle: 'Our Promise',
    promise: 'At PahadiKiltu, we believe that every product has a story worth sharing. Through our blog, we hope to preserve traditional knowledge, celebrate local culture, and inspire you to explore the richness of the Himalayas.',
    closing: 'Stay connected with the mountains. There is always another Pahadi story to discover!',
  },
  farm: {
    eyebrow: 'Field notes',
    title: 'Farm Stories',
    description: 'Follow the journey from growing season to market through photos and videos of harvests, grains, and fresh produce.',
    shopLabel: 'Shop the Harvest',
  },
  contact: {
    title: 'Contact Us',
    email: 'hello@pahadikiltu.com',
    phone: '7018777497',
    address: 'Karal, Kotkhai, Shimla, Himachal Pradesh',
  },
  hiddenHomeSections: [],
  customBlocks: [],
  pages: {
    home: {
      sections: [{
        id: 'home-media-gallery',
        type: 'gallery',
        eyebrow: 'A little closer to nature',
        heading: 'Fresh from the hills',
        description: 'Fruit, nuts and grains in photos, mixed with four short harvest clips that play as you browse.',
        items: [
          { id: 'home-media-apples', kind: 'photo', label: 'Fresh fruit', title: 'Crisp apples, picked fresh', src: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=1200&q=85', alt: 'Fresh red apples' },
          { id: 'home-media-grapes', kind: 'video', label: 'Fruit in motion', title: 'Grapes Picked by Hand', description: 'Watch ripe grapes gathered by hand among the vines.', src: 'https://videos.pexels.com/video-files/9947678/9947678-hd_1920_1080_25fps.mp4', poster: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=1200&q=85', alt: 'Grapes picked by hand' },
          { id: 'home-media-almonds', kind: 'photo', label: 'Nuts & dry fruits', title: 'Wholesome Himalayan almonds', src: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=1200&q=85', alt: 'Almonds ready to enjoy' },
          { id: 'home-media-harvest', kind: 'video', label: 'Harvest in motion', title: 'Harvest in Motion', description: 'A moving glimpse of farm life and the work behind every harvest.', src: 'https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4', poster: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85', alt: 'Harvest in the fields' },
          { id: 'home-media-grains', kind: 'photo', label: 'Grains', title: 'Goodness from the grain fields', src: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=85', alt: 'Grain field ready for harvest' },
          { id: 'home-media-rice', kind: 'video', label: 'Grains in motion', title: 'Rice Harvest Unloaded to Truck', description: 'See harvested rice transferred into a truck for the journey to market.', src: 'https://videos.pexels.com/video-files/6685751/6685751-hd_1920_1080_25fps.mp4', poster: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=85', alt: 'Rice harvest being transported' },
          { id: 'home-media-dried-fruit', kind: 'photo', label: 'Dried fruits', title: 'Naturally sweet dried fruits', src: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=1200&q=85', alt: 'A mix of naturally dried fruit' },
          { id: 'home-media-farm-market', kind: 'video', label: 'From farm to market', title: 'From Farm to Market', description: 'Follow fresh produce on its journey from the fields to the table.', src: 'https://videos.pexels.com/video-files/853889/853889-hd_1920_1080_25fps.mp4', poster: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85', alt: 'Fresh produce on its way to market' },
        ],
      }],
    },
    about: { sections: [] },
    story: { sections: [] },
    blog: { sections: [] },
    farm: {
      sections: [{
        id: 'farm-media-gallery',
        type: 'gallery',
        eyebrow: 'From the fields',
        heading: 'Harvest to market',
        items: [
          { id: 'farm-media-fields', kind: 'photo', label: 'Growing season', title: 'Fields through the growing season', description: 'A look across the green fields where each harvest begins.', src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85', alt: 'Green agricultural fields across a mountain valley' },
          { id: 'farm-media-fruit', kind: 'photo', label: 'Fruit harvest', title: 'Seasonal fruit, picked fresh', description: 'Explore the colors and textures of fresh seasonal produce.', src: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=1200&q=85', alt: 'Freshly harvested apples' },
          { id: 'farm-media-picking-video', kind: 'video', label: 'Fruit picking', title: 'Grapes Picked by Hand', description: 'Watch ripe grapes gathered by hand among the vines.', src: 'https://videos.pexels.com/video-files/9947678/9947678-hd_1920_1080_25fps.mp4', poster: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=1200&q=85', alt: 'Grapes picked by hand' },
          { id: 'farm-media-grains', kind: 'photo', label: 'Grains', title: 'From grain fields to sorting', description: 'A closer look at wholesome grains before they are prepared for market.', src: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=85', alt: 'Golden grain field ready for harvest' },
          { id: 'farm-media-packing', kind: 'photo', label: 'Sorting and packing', title: 'Careful selection before packing', description: 'Fresh produce selected and prepared for its journey to market.', src: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=85', alt: 'Fresh produce arranged for market' },
          { id: 'farm-media-grains-video', kind: 'video', label: 'Grains to market', title: 'Rice Harvest Unloaded to Truck', description: 'See harvested rice transferred into a truck for the journey to market.', src: 'https://videos.pexels.com/video-files/6685751/6685751-hd_1920_1080_25fps.mp4', poster: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=85', alt: 'Rice harvest being transported' },
          { id: 'farm-media-harvest-video', kind: 'video', label: 'Harvest in motion', title: 'Harvest in Motion', description: 'A moving glimpse of farm life and the work behind every harvest.', src: 'https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4', poster: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85', alt: 'Harvest in the fields' },
          { id: 'farm-media-market-video', kind: 'video', label: 'Farm to market', title: 'From Farm to Market', description: 'Follow fresh produce on its journey from the fields to the table.', src: 'https://videos.pexels.com/video-files/853889/853889-hd_1920_1080_25fps.mp4', poster: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85', alt: 'Fresh produce on its way to market' },
        ],
      }],
    },
    contact: { sections: [] },
  },
}

function mergeContent(saved = {}) {
  const savedNavigation = Array.isArray(saved.navigation) ? [...saved.navigation] : [...defaultSiteContent.navigation]
  for (const requiredPage of [
    { label: 'Our Story', path: '/our-story', after: '/about' },
    { label: 'Blog', path: '/blog', after: '/our-story' },
  ]) {
    if (savedNavigation.some((item) => item?.path === requiredPage.path)) continue
    const previousPageIndex = savedNavigation.findIndex((item) => item?.path === requiredPage.after)
    savedNavigation.splice(previousPageIndex < 0 ? Math.min(2, savedNavigation.length) : previousPageIndex + 1, 0, { label: requiredPage.label, path: requiredPage.path })
  }
  const savedStory = saved.story && typeof saved.story === 'object' && !Array.isArray(saved.story) ? saved.story : {}
  const savedBlog = saved.blog && typeof saved.blog === 'object' && !Array.isArray(saved.blog) ? saved.blog : {}
  const savedFarm = saved.farm && typeof saved.farm === 'object' && !Array.isArray(saved.farm) ? saved.farm : {}
  const savedPages = saved.pages && typeof saved.pages === 'object' && !Array.isArray(saved.pages) ? saved.pages : {}
  const savedAbout = saved.about && typeof saved.about === 'object' && !Array.isArray(saved.about) ? saved.about : {}
  const savedHome = saved.home && typeof saved.home === 'object' && !Array.isArray(saved.home) ? saved.home : {}
  const home = { ...defaultSiteContent.home, ...savedHome }
  if (home.title === 'Freshness from the Hills, Delivered to Your Home.' || home.title === 'Welcome to PahadiKiltu') {
    home.title = defaultSiteContent.home.title
  }
  if (home.eyebrow === 'From the hills to your home') home.eyebrow = defaultSiteContent.home.eyebrow
  if (home.description === 'Discover seasonal fruits, wholesome grains and everyday goodness from PahadiKiltu.') {
    home.description = defaultSiteContent.home.description
  }
  if (home.assurance === 'Locally sourced • Fresh quality • Convenient delivery') {
    home.assurance = defaultSiteContent.home.assurance
  }
  const boundedText = (value, fallback, maxLength) => typeof value === 'string' ? value.slice(0, maxLength) : fallback
  const storyParagraphs = (value, fallback) => Array.isArray(value)
    ? value.filter((paragraph) => typeof paragraph === 'string').slice(0, 20).map((paragraph) => paragraph.slice(0, 2000))
    : fallback
  const offerings = Array.isArray(savedStory.offerings)
    ? savedStory.offerings.filter((item) => item && typeof item === 'object').slice(0, 20).map((item) => ({
      title: boundedText(item.title, '', 100),
      description: boundedText(item.description, '', 500),
    })).filter((item) => item.title || item.description)
    : defaultSiteContent.story.offerings
  const aboutHighlights = Array.isArray(savedAbout.highlights)
    ? savedAbout.highlights.filter((item) => item && typeof item === 'object').slice(0, 20).map((item, index) => ({
      title: boundedText(item.title, '', 120),
      description: boundedText(item.description, '', 500),
      imageTarget: boundedText(item.imageTarget, defaultSiteContent.about.highlights[index]?.imageTarget || '', 120),
      fallback: boundedText(item.fallback, defaultSiteContent.about.highlights[index]?.fallback || '', 2000),
    })).filter((item) => item.title || item.description)
    : defaultSiteContent.about.highlights
  const blogStories = Array.isArray(savedBlog.stories)
    ? savedBlog.stories.filter((item) => item && typeof item === 'object').slice(0, 50).map((item) => ({
      title: boundedText(item.title, '', 160),
      description: boundedText(item.description, '', 2000),
      image: boundedText(item.image, '', 2000),
      imageAlt: boundedText(item.imageAlt, '', 200),
    })).filter((item) => item.title || item.description)
    : defaultSiteContent.blog.stories
  const pageKeys = ['home', 'about', 'story', 'blog', 'farm', 'contact']
  const pageSections = Object.fromEntries(pageKeys.map((pageKey) => {
    const savedPage = savedPages[pageKey] && typeof savedPages[pageKey] === 'object' && !Array.isArray(savedPages[pageKey])
      ? savedPages[pageKey]
      : {}
    const sourceSections = Array.isArray(savedPage.sections) ? savedPage.sections : defaultSiteContent.pages[pageKey].sections
    const sections = sourceSections.filter((section) => section && typeof section === 'object').slice(0, 30).map((section, sectionIndex) => {
      const type = section.type === 'gallery' ? 'gallery' : 'text'
      const items = type === 'gallery' && Array.isArray(section.items)
        ? section.items.filter((item) => item && typeof item === 'object').slice(0, 50).map((item, itemIndex) => ({
          id: boundedText(item.id, `${pageKey}-media-${itemIndex}`, 80),
          kind: item.kind === 'video' ? 'video' : 'photo',
          label: boundedText(item.label, '', 80),
          title: boundedText(item.title, '', 160),
          description: boundedText(item.description, '', 1000),
          src: boundedText(item.src, '', 2000),
          poster: boundedText(item.poster, '', 2000),
          alt: boundedText(item.alt, '', 200),
          mediaId: boundedText(item.mediaId, '', 40),
          mimeType: ['video/mp4', 'video/webm'].includes(item.mimeType) ? item.mimeType : '',
        })).filter((item) => item.title || item.src)
        : []
      return {
        id: boundedText(section.id, `${pageKey}-section-${sectionIndex}`, 80),
        type,
        eyebrow: boundedText(section.eyebrow, '', 100),
        heading: boundedText(section.heading, '', 160),
        text: boundedText(section.text, '', 3000),
        items,
      }
    }).filter((section) => section.heading || section.text || section.items.length)
    return [pageKey, { sections }]
  }))
  return {
    ...defaultSiteContent,
    ...saved,
    instagramUrl: validateSocialUrl(saved.instagramUrl, 'instagram.com'),
    facebookUrl: validateSocialUrl(saved.facebookUrl, 'facebook.com'),
    home,
    about: {
      ...defaultSiteContent.about,
      ...savedAbout,
      paragraphs: Array.isArray(savedAbout.paragraphs) ? storyParagraphs(savedAbout.paragraphs, defaultSiteContent.about.paragraphs) : defaultSiteContent.about.paragraphs,
      highlights: aboutHighlights,
    },
    contact: { ...defaultSiteContent.contact, ...(saved.contact || {}) },
    story: {
      title: boundedText(savedStory.title, defaultSiteContent.story.title, 160),
      subtitle: boundedText(savedStory.subtitle, defaultSiteContent.story.subtitle, 240),
      introduction: storyParagraphs(savedStory.introduction, defaultSiteContent.story.introduction),
      meaningTitle: boundedText(savedStory.meaningTitle, defaultSiteContent.story.meaningTitle, 120),
      meaning: storyParagraphs(savedStory.meaning, defaultSiteContent.story.meaning),
      offeringsTitle: boundedText(savedStory.offeringsTitle, defaultSiteContent.story.offeringsTitle, 120),
      offeringsIntroduction: boundedText(savedStory.offeringsIntroduction, defaultSiteContent.story.offeringsIntroduction, 1000),
      offerings,
      visionTitle: boundedText(savedStory.visionTitle, defaultSiteContent.story.visionTitle, 120),
      vision: storyParagraphs(savedStory.vision, defaultSiteContent.story.vision),
      moreTitle: boundedText(savedStory.moreTitle, defaultSiteContent.story.moreTitle, 120),
      more: storyParagraphs(savedStory.more, defaultSiteContent.story.more),
      closing: boundedText(savedStory.closing, defaultSiteContent.story.closing, 240),
      tagline: boundedText(savedStory.tagline, defaultSiteContent.story.tagline, 240),
    },
    blog: {
      title: boundedText(savedBlog.title, defaultSiteContent.blog.title, 160),
      subtitle: boundedText(savedBlog.subtitle, defaultSiteContent.blog.subtitle, 240),
      welcome: boundedText(savedBlog.welcome, defaultSiteContent.blog.welcome, 500),
      introduction: storyParagraphs(savedBlog.introduction, defaultSiteContent.blog.introduction),
      callout: boundedText(savedBlog.callout, defaultSiteContent.blog.callout, 240),
      storiesTitle: boundedText(savedBlog.storiesTitle, defaultSiteContent.blog.storiesTitle, 120),
      stories: blogStories,
      promiseTitle: boundedText(savedBlog.promiseTitle, defaultSiteContent.blog.promiseTitle, 120),
      promise: boundedText(savedBlog.promise, defaultSiteContent.blog.promise, 2000),
      closing: boundedText(savedBlog.closing, defaultSiteContent.blog.closing, 500),
    },
    farm: {
      eyebrow: boundedText(savedFarm.eyebrow, defaultSiteContent.farm.eyebrow, 100),
      title: boundedText(savedFarm.title, defaultSiteContent.farm.title, 160),
      description: boundedText(savedFarm.description, defaultSiteContent.farm.description, 1000),
      shopLabel: boundedText(savedFarm.shopLabel, defaultSiteContent.farm.shopLabel, 80),
    },
    navigation: savedNavigation,
    hiddenHomeSections: Array.isArray(saved.hiddenHomeSections) ? saved.hiddenHomeSections : [],
    customBlocks: Array.isArray(saved.customBlocks) ? saved.customBlocks : [],
    pages: pageSections,
  }
}

function validateSocialUrl(value, allowedDomain) {
  if (typeof value !== 'string' || !value.trim()) return ''
  let url
  try {
    url = new URL(value.trim())
  } catch {
    throw new Error(`Enter a valid HTTPS ${allowedDomain} profile URL.`)
  }
  if (url.protocol !== 'https:' || !(url.hostname === allowedDomain || url.hostname.endsWith(`.${allowedDomain}`))) {
    throw new Error(`Enter a valid HTTPS ${allowedDomain} profile URL.`)
  }
  return url.toString()
}

export async function getSiteContent() {
  if (useNetlifyBlobs) {
    const store = getStore({ name: blobStoreName, consistency: 'strong' })
    return mergeContent((await store.get(blobKey, { type: 'json' })) || {})
  }
  if (!fs.existsSync(contentFile)) return mergeContent()
  return mergeContent(JSON.parse(fs.readFileSync(contentFile, 'utf8')))
}

export async function saveSiteContent(content) {
  if (!content || typeof content !== 'object' || Array.isArray(content)) {
    throw new Error('Site content must be an object.')
  }
  const saved = mergeContent(content)
  saved.navigation = saved.navigation
    .filter((item) => item && typeof item.label === 'string' && typeof item.path === 'string')
    .map((item) => ({ label: item.label.trim().slice(0, 40), path: item.path.trim().slice(0, 200) }))
    .filter((item) => item.label && item.path)
  saved.customBlocks = saved.customBlocks
    .filter((block) => block && typeof block.id === 'string')
    .map((block) => ({
      id: block.id,
      type: ['text', 'image', 'link'].includes(block.type) ? block.type : 'text',
      title: String(block.title || '').slice(0, 160),
      text: String(block.text || '').slice(0, 1000),
      image: String(block.image || '').slice(0, 2000),
      path: String(block.path || '').slice(0, 500),
      buttonLabel: String(block.buttonLabel || '').slice(0, 60),
      enabled: block.enabled !== false,
    }))
  if (useNetlifyBlobs) {
    const store = getStore({ name: blobStoreName, consistency: 'strong' })
    await store.setJSON(blobKey, saved)
  } else {
    fs.mkdirSync(dataDir, { recursive: true })
    fs.writeFileSync(contentFile, JSON.stringify(saved, null, 2), 'utf8')
  }
  return saved
}
