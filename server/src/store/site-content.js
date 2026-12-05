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
    eyebrow: 'From the hills to your home',
    title: 'Freshness from the Hills, Delivered to Your Home.',
    description: 'Discover seasonal fruits, wholesome grains and everyday goodness from PahadiKiltu.',
    assurance: 'Locally sourced • Fresh quality • Convenient delivery',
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
  contact: {
    title: 'Contact Us',
    email: 'hello@pahadikiltu.com',
    phone: '7018777497',
    address: 'Karal, Kotkhai, Shimla, Himachal Pradesh',
  },
  hiddenHomeSections: [],
  customBlocks: [],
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
  const blogStories = Array.isArray(savedBlog.stories)
    ? savedBlog.stories.filter((item) => item && typeof item === 'object').slice(0, 50).map((item) => ({
      title: boundedText(item.title, '', 160),
      description: boundedText(item.description, '', 2000),
      image: boundedText(item.image, '', 2000),
      imageAlt: boundedText(item.imageAlt, '', 200),
    })).filter((item) => item.title || item.description)
    : defaultSiteContent.blog.stories
  return {
    ...defaultSiteContent,
    ...saved,
    home: { ...defaultSiteContent.home, ...(saved.home || {}) },
    about: { ...defaultSiteContent.about, ...(saved.about || {}), paragraphs: Array.isArray(saved.about?.paragraphs) ? saved.about.paragraphs : defaultSiteContent.about.paragraphs },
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
    navigation: savedNavigation,
    hiddenHomeSections: Array.isArray(saved.hiddenHomeSections) ? saved.hiddenHomeSections : [],
    customBlocks: Array.isArray(saved.customBlocks) ? saved.customBlocks : [],
  }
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
