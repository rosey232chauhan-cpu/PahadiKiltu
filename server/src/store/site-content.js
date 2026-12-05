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
  if (!savedNavigation.some((item) => item?.path === '/our-story')) {
    const aboutIndex = savedNavigation.findIndex((item) => item?.path === '/about')
    savedNavigation.splice(aboutIndex < 0 ? Math.min(2, savedNavigation.length) : aboutIndex + 1, 0, { label: 'Our Story', path: '/our-story' })
  }
  const savedStory = saved.story && typeof saved.story === 'object' && !Array.isArray(saved.story) ? saved.story : {}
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
