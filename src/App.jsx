import { useState, useEffect, useLayoutEffect, useRef, useSyncExternalStore, Fragment } from 'react'
import { flushSync } from 'react-dom'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import {
  Sun,
  Moon,
  Clock,
  Phone,
  Mail,
  LifeBuoy,
  MapPin,
  Tag,
  Crosshair,
  Truck,
  Hammer,
  Gauge,
  Disc,
  Cog,
  MessageCircle,
  Star,
  Quote,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  HandCoins,
  Menu,
  X,
  Plus,
} from 'lucide-react'
import './App.css'
import { AppPromo, HeroAppLink } from './AppPromo.jsx'
import logoDark from './assets/darkmode.png'
import logoLight from './assets/lightmode.png'
import shopPhoto from './assets/download.jpg'
import ownerPhoto from './assets/owner.png'

const PHONE = {
  local: '70 428 165',
  intl: '+961 70 428 165',
  e164: '96170428165',
}

const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps?cid=17945674084077065066'

const REVIEWS = [
  {
    author: 'milena najeeb',
    rating: 5,
    en: '"The best service, the owner is very friendly and the staff is very professional."',
    ar: '"أفضل خدمة، صاحب المحل لطيف جداً والفريق محترف جداً."',
  },
  {
    author: 'Houssein Al Shami Abboud',
    rating: 5,
    en: '"Excellent service."',
    ar: '"خدمة ممتازة."',
  },
  {
    author: 'Rami Bnc',
    rating: 4,
    en: '"Great service, helpful & kind people, they will do the job."',
    ar: '"خدمة ممتازة، أشخاص لطيفون ومتعاونون، ينجزون العمل كما يجب."',
  },
]

const EMAIL = {
  info: 'info@zeintyres.com',
  support: 'support@zeintyres.com',
}

const OWNER = {
  since: 2009,
  instagram: 'https://www.instagram.com/abdelkarim.elzein/',
  facebook: 'https://www.facebook.com/abdul.karim.a.el.zein',
}

// Every page has an English address and an Arabic one under /ar/, so search engines index both
// languages. The address decides the language.
const HOME_URL = import.meta.env.BASE_URL
const AR_HOME_URL = `${HOME_URL}ar/`
const isArabicPath = (path) => path === AR_HOME_URL.slice(0, -1) || path.startsWith(AR_HOME_URL)
const urlsFor = (language) => {
  const home = language === 'ar' ? AR_HOME_URL : HOME_URL
  return { home, about: `${home}about/`, privacy: `${home}privacy/`, terms: `${home}terms/` }
}
const otherLanguagePath = (path, language) =>
  language === 'ar' ? HOME_URL + path.slice(AR_HOME_URL.length) : AR_HOME_URL + path.slice(HOME_URL.length)
const isPage = (path, name) => new RegExp(`/${name}(/|/index\\.html)?$`).test(path)

const FacebookLogo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const InstagramLogo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z"/>
    <circle cx="17.5" cy="6.5" r="1.5"/>
  </svg>
)

const TikTokLogo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1 0-5.18c.27 0 .52.04.77.12v-3.2a5.8 5.8 0 0 0-.77-.05A5.72 5.72 0 0 0 4.14 15.3 5.72 5.72 0 0 0 9.86 21a5.72 5.72 0 0 0 5.72-5.72V9.01a7.35 7.35 0 0 0 4.28 1.37V7.3a4.28 4.28 0 0 1-3.26-1.48z"/>
  </svg>
)

const translations = {
  en: {
    welcome: 'Welcome to',
    tagline: 'Tyres, rims and wheel alignment in Amchit, Lebanon',
    description: 'Professional tire sales, repairs, maintenance & wheel alignment.',
    hours24: 'Open 24/7, every day of the year',
    location: 'Facing McDonald\'s, Amchit, Lebanon',
    liveNow: 'Open now · 24/7',
    servicesEyebrow: 'What we do',
    galleryEyebrow: 'Inside the shop',
    reviewsEyebrow: 'Testimonials',
    contactEyebrow: 'Contact',
    socialEyebrow: 'Social',
    googleReview: 'Google review',
    quickLinks: 'Quick links',
    contactBtn: 'Contact Us',
    whatsappBtn: 'WhatsApp Now',
    open24: '24/7 Open',
    alwaysReady: 'Always Ready',
    callWhatsapp: 'Call & WhatsApp',
    emailUs: 'Email Us',
    roadsideService: '24/7 SOS Roadside Service',
    weComeToYou: 'Stuck on the road? Call us, day or night',
    ourServices: 'Our Services',
    servicesDesc: 'Tyres, rims and alignment under one roof',
    statement: 'Tyres, rims and alignment [done right], day or night, [every day of the year], right here in Amchit.',
    statHours: 'hours a day',
    statDays: 'days a week',
    statServices: 'services under one roof',
    aboutEyebrow: 'About Zein Tyres',
    backHome: 'Back to home',
    ownerName: 'Abdul Karim Al Zein',
    ownerFirst: 'Abdul Karim',
    ownerLast: 'Al Zein',
    ownerRole: 'Owner & CEO',
    aboutLede: 'Founder of Zein Tyres and a tyre and rim dealer for cars and trucks since 2009, supplying everything they need, from oil to batteries.',
    aboutSince: 'Since',
    ownerFollow: 'Follow Abdul Karim',
    aboutStoryEyebrow: 'His story',
    aboutStoryTitle: 'Treat every car as if it were your own.',
    aboutBio: [
      'Abdul Karim Al Zein is the owner and CEO of Zein Tyres. Since 2009 he has been dealing in tyres and rims for cars and trucks, along with everything they need, from oil to batteries, and he built the shop around one simple idea: treat every customer\'s car as if it were your own.',
      'That means honest advice on what your car actually needs, fair prices, and a workshop that stays open day and night, because a flat tyre never waits for business hours.',
    ],
    aboutYears: 'years of experience',
    aboutStarted: 'the year he started',
    aboutOpen: 'open, all year round',
    valuesEyebrow: 'What he stands for',
    valuesTitle: 'How he runs the shop',
    values: [
      { title: 'Honest advice', text: 'He tells you what your car actually needs, and nothing it doesn\'t.' },
      { title: 'Fair prices', text: 'Clear prices for tyres, rims and repairs, with no surprises at the end.' },
      { title: 'Zein Tyres Establishment', text: 'Open 24/7 with SOS roadside service, because a flat tyre never waits for business hours.' },
    ],
    aboutCtaTitle: 'Need tyres? Come and see us.',
    storyEyebrow: 'How it works',
    storyTitle: 'From flat tyre to back on the road',
    storySteps: [
      { title: 'Call or drive in', text: 'Ring us, send a WhatsApp or just pull in. We\'re open around the clock, and we come to you if you\'re stuck on the road.' },
      { title: 'We check everything', text: 'We look at the tyre, the rim and the pressure, and tell you what your car actually needs.' },
      { title: 'Repair or replace', text: 'Puncture repairs, new tyres, rim straightening or wheel alignment, done in our workshop.' },
      { title: 'Back on the road', text: 'Fitted, tightened and pressure-checked, so you drive away safe.' },
    ],
    tireSales: 'Tire Sales',
    tireSalesDesc: 'New and used tyres in many sizes and brands, for every budget.',
    tireRepairs: 'Tire Repairs',
    tireRepairsDesc: 'Puncture repairs and patching, so you can get back on the road.',
    maintenance: 'Maintenance',
    maintenanceDesc: 'Pressure checks and tyre rotation to make your tyres last longer.',
    wheelAlignment: 'Wheel Alignment',
    wheelAlignmentDesc: 'Alignment so your car drives straight and your tyres wear evenly.',
    rimSales: 'Rim Sales',
    rimSalesDesc: 'Alloy and steel rims in many sizes and styles.',
    rimRepairs: 'Rim Repairs',
    rimRepairsDesc: 'Straightening, welding and refinishing for bent or damaged rims.',
    ourShop: 'Our Shop',
    shopDesc: 'Inside our workshop in Amchit',
    professionalSetup: 'Our workshop',
    customerReviews: 'Customer Reviews',
    reviewsDesc: 'What our customers say on Google',
    seeAllReviews: 'Read all our reviews on Google →',
    faqEyebrow: 'FAQ',
    faqTitle: 'Common questions',
    faqDesc: 'Quick answers before you call',
    faqs: [
      { q: 'Are you open at night?', a: 'Yes. We are open 24 hours a day, 7 days a week, every day of the year, including weekends and holidays.' },
      { q: 'I have a flat tyre on the road. Can you come to me?', a: 'Yes. Our SOS roadside service runs 24/7. Call or WhatsApp us on {phone} and we will come to you in Amchit, Jbeil (Byblos), Batroun and the surrounding area.' },
      { q: 'Where is the shop?', a: 'On the Jbeil highway in Amchit, Lebanon, facing McDonald\'s.' },
      { q: 'Do you have tyres for trucks?', a: 'Yes. We sell tyres and rims for cars and trucks, new and used, in many sizes and brands.' },
      { q: 'Do you sell car batteries and engine oil?', a: 'Yes. Along with tyres and rims, we sell car batteries and engine oil.' },
      { q: 'Do you do wheel alignment and rim repairs?', a: 'Yes. Wheel alignment, puncture repairs, tyre rotation, and rim straightening, welding and refinishing are all done in our workshop.' },
      { q: 'Do I need an appointment?', a: 'No. You can drive in at any hour without one. If you prefer, call or WhatsApp us on {phone} to book a time.' },
      { q: 'Do you have an app?', a: 'Yes. The Zein Tyres app is free on the App Store for iPhone. Use it to send an SOS, book a service, or order tyres, rims, oils and batteries with free delivery anywhere in Lebanon. The Android version is coming soon.' },
    ],
    getInTouch: 'Get in Touch',
    helpDesc: 'We\'re here to help 24/7',
    phoneLabel: 'Phone',
    whatsappLabel: 'WhatsApp',
    emailLabel: 'Email',
    supportLabel: 'Support',
    locationLabel: 'Location',
    amchitLeb: 'Amchit, Lebanon',
    facingMcDonald: 'Facing McDonald\'s',
    hoursLabel: 'Hours',
    ambitLabel: 'Amchit, Lebanon Facing McDonald\'s',
    followUs: 'Follow Us',
    socialDesc: 'Follow us on Facebook, Instagram and TikTok',
    facebook: 'Facebook',
    instagram: 'Instagram',
    tiktok: 'TikTok',
    copyright: '© 2026 Zein Tyres. All rights reserved.',
    professionalService: 'Professional tire service in Amchit, Lebanon',
    home: 'Home',
    about: 'About',
    services: 'Services',
    gallery: 'Gallery',
    reviews: 'Reviews',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    darkModeLabel: 'Switch to dark mode',
    lightModeLabel: 'Switch to light mode',
    appHeroLink: 'Get the Zein Tyres app',
    appEyebrow: 'The Zein Tyres app',
    appTitleA: 'Roadside help, bookings',
    appTitleB: 'and tyres on your phone.',
    appDesc: 'Send an SOS, book a service, or order tyres, rims, oils and batteries, any time, from anywhere in Lebanon.',
    appFeatures: [
      { title: 'SOS in one tap', text: 'Every technician is alerted at once. Watch yours arrive on the map.' },
      { title: 'Book a service 24/7', text: 'Pick any time. We’re open around the clock.' },
      { title: 'Tyres, rims, oils & batteries', text: 'Free pickup at the shop, or free delivery anywhere in Lebanon.' },
      { title: 'Safe card payment', text: 'Visa and Mastercard, processed securely. We never see your card.' },
    ],
    appStoreSmall: 'Download on the',
    playSmall: 'GET IT ON',
    storeSoon: 'Coming soon to',
    appFree: 'Free to download for iPhone and Android.',
    appFreeIos: 'Free on iPhone now. Coming soon to Android.',
    appScanTitle: 'Scan to download',
    appScanText: 'Point your phone’s camera at the code.',
    privacyLink: 'Privacy Policy',
    privacy: {
      eyebrow: 'Zein Tyres app',
      title: 'Privacy Policy',
      lede: 'How the Zein Tyres app collects, uses and deletes your information.',
      sections: [
        {
          heading: '1. Information We Collect',
          body: 'We collect the details you give us (such as your name, email, phone number, delivery address and vehicle information) and information created as you use the app, like orders and service bookings.',
        },
        {
          heading: '2. How We Use It',
          body: 'We use your information to create and manage your account, process orders and bookings, provide support, and improve the app. We may contact you about your orders and appointments.',
        },
        {
          heading: '3. Sign-In Providers',
          body: 'If you sign in with Apple, Google, phone or email, we receive basic account details from that provider to identify you. We do not receive your provider password.',
        },
        {
          heading: '4. Sharing',
          body: 'We do not sell your personal information. We share it only with service providers who help us operate the app (such as payment, hosting and messaging providers) and where required by law.',
        },
        {
          heading: '5. Data Retention',
          body: 'We keep your information for as long as your account is active. When you delete your account, we keep records of past orders, payments and bookings for our accounts and legal obligations, with your name, phone number, notes and exact location removed.',
        },
        {
          heading: '6. Your Choices',
          body: 'You can review and update your profile in the app. You can delete your account at any time from Profile → Delete Account, which permanently removes your account, profile, photo and saved cars. You can also ask us to delete it by contacting us.',
        },
        {
          heading: '7. Security',
          body: 'We take reasonable measures to protect your information, but no method of transmission or storage is completely secure.',
        },
      ],
      contactHeading: '8. Contact',
      contactBody: 'For privacy questions or requests, contact Zein Tyres:',
      deleteHeading: 'Deleting your account',
      deleteSteps: ['Open the Zein Tyres app and sign in.', 'Go to Profile → Delete Account and confirm.'],
      deleteWhat: 'Your account, profile, photo and saved cars are deleted straight away. Records of past orders, payments and bookings are kept for our accounts, without your name, phone number, notes or exact location.',
      deleteNoApp: 'Can’t use the app? Contact us on WhatsApp or by email from the phone number or email on your account, and we’ll delete it for you.',
    },
    termsLink: 'Terms of Service',
    terms: {
      eyebrow: 'Zein Tyres app',
      title: 'Terms of Service',
      lede: 'The rules for using the Zein Tyres app and the services you book through it.',
      updated: 'Last updated: November 25, 2026',
      sections: [
        {
          heading: '1. About These Terms',
          body: 'The Zein Tyres app is run by Zein Tyres Establishment in Amchit, Lebanon (“we”, “us”). By creating an account or using the app, you agree to these terms and to our Privacy Policy. If you don’t agree, please don’t use the app.',
        },
        {
          heading: '2. Your Account',
          body: 'You can sign in with Apple, Google, a phone number or an email address. Keep that sign-in secure, because you are responsible for what happens on your account. Give accurate details, especially your phone number, because technicians and delivery drivers use it to reach you. Technician accounts are for Zein Tyres staff and are set up by us. You can delete your account at any time from Profile → Delete Account.',
        },
        {
          heading: '3. Roadside SOS',
          body: 'An SOS alerts our available technicians, and the first one to accept comes to the location your phone shares. Arrival times are estimates that depend on distance, traffic and who is free, and we can’t promise a technician will be available at every moment. In an accident with injuries or any medical emergency, call the emergency services first (Red Cross 140, Internal Security Forces 112, Civil Defense 125). The technician sets the price of an SOS job on site and you pay it in person. Signed-in customers get the SOS discount shown in the app when they send the SOS. If you no longer need help, cancel the SOS in the app straight away.',
        },
        {
          heading: '4. Service Bookings',
          body: 'A booking is a request for a time slot, and it is confirmed when a technician accepts it. The final price depends on the work done; it is set when the job is finished and paid in person. You can cancel a booking in the app before its appointment time. If you can’t make it, please cancel so the slot can go to someone else.',
        },
        {
          heading: '5. Store Orders and Payment',
          body: 'Prices are in US dollars and are shown before you pay. Card payments are processed by our payment provider, areeba; we never see or store your full card number. An order is confirmed once the payment goes through. Stock is limited. If we can’t fulfil an order, we will cancel it and refund your card. You can pick your order up at the shop or have it delivered within Lebanon; delivery times are estimates, and any delivery fee is shown before you pay.',
        },
        {
          heading: '6. Problems and Refunds',
          body: 'If something is wrong with an order or a job, contact us and we will work it out with you. Refunds for card payments go back to the card you paid with; how long they take to appear depends on your bank.',
        },
        {
          heading: '7. Acceptable Use',
          body: 'Don’t misuse the app. That includes sending false SOS requests, making fake bookings or orders, being abusive to technicians or staff, and trying to break or get around the app’s security. We may suspend or delete accounts that do.',
        },
        {
          heading: '8. Changes',
          body: 'We may change, pause or stop parts of the app, and update prices, products and these terms. When we change these terms, we update the date at the top of this page. Using the app after a change means you accept the updated terms.',
        },
        {
          heading: '9. Liability',
          body: 'The app is provided “as is”. To the extent Lebanese law allows, we are not liable for indirect losses (such as lost time or income) from using the app or from a delay in a technician reaching you. Nothing in these terms limits any right you have under Lebanese consumer protection law.',
        },
        {
          heading: '10. Governing Law',
          body: 'These terms are governed by the laws of Lebanon.',
        },
      ],
      contactHeading: '11. Contact',
      contactBody: 'Questions about these terms? Contact Zein Tyres:',
    },
  },
  ar: {
    welcome: 'أهلا و سهلا ب',
    tagline: 'إطارات وجنوط وضبط عجلات في عمشيت، لبنان',
    description: 'بيع وإصلاح وصيانة إطارات وضبط عجلات احترافي.',
    hours24: 'مفتوح 24/7، كل أيام السنة',
    location: 'مقابل ماكدونالدز، عمشيت، لبنان',
    liveNow: 'مفتوح الآن · 24/7',
    servicesEyebrow: 'ماذا نقدم',
    galleryEyebrow: 'داخل المحل',
    reviewsEyebrow: 'آراء العملاء',
    contactEyebrow: 'اتصل بنا',
    socialEyebrow: 'تواصل اجتماعي',
    googleReview: 'تقييم على جوجل',
    quickLinks: 'روابط سريعة',
    contactBtn: 'تواصل معنا',
    whatsappBtn: 'واتس أب الآن',
    open24: 'مفتوح 24/7',
    alwaysReady: 'جاهز دائماً',
    callWhatsapp: 'اتصل أو واتس أب',
    emailUs: 'راسلنا بالبريد',
    roadsideService: 'خدمة طوارئ على الطريق 24/7',
    weComeToYou: 'عالق على الطريق؟ اتصل بنا ليلاً أو نهاراً',
    ourServices: 'خدماتنا',
    servicesDesc: 'إطارات وجنوط وضبط عجلات في مكان واحد',
    statement: 'إطارات وجنوط وضبط عجلات [بإتقان]، ليلاً أو نهاراً، [كل أيام السنة]، هنا في عمشيت.',
    statHours: 'ساعة في اليوم',
    statDays: 'أيام في الأسبوع',
    statServices: 'خدمات تحت سقف واحد',
    aboutEyebrow: 'عن زين تايرز',
    backHome: 'العودة إلى الرئيسية',
    ownerName: 'عبد الكريم الزين',
    ownerFirst: 'عبد الكريم',
    ownerLast: 'الزين',
    ownerRole: 'المالك والرئيس التنفيذي',
    aboutLede: 'صاحب زين تايرز، وتاجر إطارات وجنوط للسيارات والشاحنات منذ عام 2009، مع كامل مستلزماتها من زيوت وبطاريات.',
    aboutSince: 'منذ',
    ownerFollow: 'تابع عبد الكريم',
    aboutStoryEyebrow: 'قصته',
    aboutStoryTitle: 'عامل كل سيارة كأنها سيارتك.',
    aboutBio: [
      'عبد الكريم الزين هو مالك زين تايرز ورئيسها التنفيذي. منذ عام 2009 وهو يعمل في تجارة الإطارات والجنوط للسيارات والشاحنات ومستلزماتها من زيوت وبطاريات، وقد بنى المحل على فكرة بسيطة: أن يعامل سيارة كل زبون كأنها سيارته.',
      'وهذا يعني نصيحة صادقة بما تحتاجه سيارتك فعلاً، وأسعاراً عادلة، وورشة مفتوحة ليلاً ونهاراً، لأن الإطار المثقوب لا ينتظر ساعات العمل.',
    ],
    aboutYears: 'سنة من الخبرة',
    aboutStarted: 'سنة البداية',
    aboutOpen: 'مفتوح طوال السنة',
    valuesEyebrow: 'ما يؤمن به',
    valuesTitle: 'كيف يدير المحل',
    values: [
      { title: 'نصيحة صادقة', text: 'يقول لك ما تحتاجه سيارتك فعلاً، ولا شيء غير ذلك.' },
      { title: 'أسعار عادلة', text: 'أسعار واضحة للإطارات والجنوط والتصليحات، بلا مفاجآت في النهاية.' },
      { title: 'مؤسسة زين تايرز', text: 'مفتوحة 24/7 مع خدمة طوارئ على الطريق، لأن الإطار المثقوب لا ينتظر ساعات العمل.' },
    ],
    aboutCtaTitle: 'تحتاج إطارات؟ تفضّل لزيارتنا.',
    storyEyebrow: 'كيف نعمل',
    storyTitle: 'من الإطار المثقوب إلى الطريق من جديد',
    storySteps: [
      { title: 'اتصل أو تعال إلينا', text: 'اتصل بنا أو راسلنا على واتس أب أو تعال مباشرة. نحن مفتوحون على مدار الساعة، ونأتي إليك إذا تعطّلت على الطريق.' },
      { title: 'نفحص كل شيء', text: 'نفحص الإطار والجنط والضغط، ونقول لك ما تحتاجه سيارتك فعلاً.' },
      { title: 'إصلاح أو تبديل', text: 'إصلاح الثقوب، إطارات جديدة، تعديل الجنوط أو ضبط العجلات، في ورشتنا.' },
      { title: 'انطلق بأمان', text: 'نركّب ونشدّ ونتأكد من الضغط، لتعود إلى الطريق بأمان.' },
    ],
    tireSales: 'بيع الإطارات',
    tireSalesDesc: 'إطارات جديدة ومستعملة بمقاسات وماركات متعددة، لكل الميزانيات.',
    tireRepairs: 'إصلاح الإطارات',
    tireRepairsDesc: 'إصلاح الثقوب وترقيع الإطارات لتعود إلى الطريق.',
    maintenance: 'الصيانة',
    maintenanceDesc: 'فحص الضغط وتبديل مواقع الإطارات لتدوم أطول.',
    wheelAlignment: 'ضبط العجلات',
    wheelAlignmentDesc: 'ضبط العجلات لتسير سيارتك باستقامة وتتآكل الإطارات بالتساوي.',
    rimSales: 'بيع الجنوط',
    rimSalesDesc: 'جنوط ألمنيوم وحديد بمقاسات وأشكال متنوعة.',
    rimRepairs: 'إصلاح الجنوط',
    rimRepairsDesc: 'تعديل ولحام وتلميع الجنوط المعوجة أو المتضررة.',
    ourShop: 'متجرنا',
    shopDesc: 'داخل ورشتنا في عمشيت',
    professionalSetup: 'ورشتنا',
    customerReviews: 'تقييمات العملاء',
    reviewsDesc: 'ما يقوله عملاؤنا على جوجل',
    seeAllReviews: '← اقرأ كل التقييمات على جوجل',
    faqEyebrow: 'أسئلة شائعة',
    faqTitle: 'أسئلة يطرحها الزبائن',
    faqDesc: 'إجابات سريعة قبل أن تتصل',
    faqs: [
      { q: 'هل أنتم مفتوحون في الليل؟', a: 'نعم. نحن مفتوحون 24 ساعة في اليوم، 7 أيام في الأسبوع، كل أيام السنة، بما في ذلك العطل والأعياد.' },
      { q: 'عندي إطار مثقوب على الطريق. هل تأتون إليّ؟', a: 'نعم. خدمة الطوارئ على الطريق تعمل 24/7. اتصل بنا أو راسلنا على واتس أب على {phone} ونأتي إليك في عمشيت وجبيل والبترون والمناطق المجاورة.' },
      { q: 'أين يقع المحل؟', a: 'على أوتوستراد جبيل في عمشيت، لبنان، مقابل ماكدونالدز.' },
      { q: 'هل عندكم إطارات للشاحنات؟', a: 'نعم. نبيع إطارات وجنوط للسيارات والشاحنات، جديدة ومستعملة، بقياسات وماركات كثيرة.' },
      { q: 'هل تبيعون بطاريات وزيوت للسيارات؟', a: 'نعم. إلى جانب الإطارات والجنوط، نبيع بطاريات السيارات وزيوت المحركات.' },
      { q: 'هل تقومون بضبط العجلات وإصلاح الجنوط؟', a: 'نعم. ضبط العجلات، وتصليح ثقوب الإطارات، وتدوير الإطارات، وتقويم الجنوط ولحامها وإعادة طلائها، كلها تتم في ورشتنا.' },
      { q: 'هل أحتاج إلى موعد مسبق؟', a: 'لا. يمكنك أن تأتي في أي ساعة من دون موعد. وإذا كنت تفضّل، اتصل بنا أو راسلنا على واتس أب على {phone} لحجز موعد.' },
      { q: 'هل عندكم تطبيق؟', a: 'نعم. تطبيق زين تايرز مجاني على App Store لأجهزة آيفون. من خلاله يمكنك طلب النجدة على الطريق، وحجز خدمة، وطلب الإطارات والجنوط والزيوت والبطاريات مع توصيل مجاني إلى أي مكان في لبنان. نسخة أندرويد قريباً.' },
    ],
    getInTouch: 'تواصل معنا',
    helpDesc: 'نحن هنا لمساعدتك 24/7',
    phoneLabel: 'الهاتف',
    whatsappLabel: 'واتس أب',
    emailLabel: 'البريد الإلكتروني',
    supportLabel: 'الدعم الفني',
    locationLabel: 'الموقع',
    amchitLeb: 'عمشيت، لبنان',
    facingMcDonald: 'مقابل ماكدونالد',
    hoursLabel: 'ساعات العمل',
    ambitLabel: 'عمشيت، لبنان مقابل ماكدونالد',
    followUs: 'تابعنا',
    socialDesc: 'تابعنا على فيسبوك وإنستغرام وتيك توك',
    facebook: 'فيسبوك',
    instagram: 'إنستجرام',
    tiktok: 'تيك توك',
    copyright: '© 2026 زين تايرز. جميع الحقوق محفوظة.',
    professionalService: 'خدمة إطارات احترافية في عمشيت، لبنان',
    home: 'الرئيسية',
    about: 'من نحن',
    services: 'الخدمات',
    gallery: 'المعرض',
    reviews: 'التقييمات',
    contact: 'تواصل',
    openMenu: 'افتح القائمة',
    closeMenu: 'أغلق القائمة',
    darkModeLabel: 'التبديل إلى الوضع الليلي',
    lightModeLabel: 'التبديل إلى الوضع النهاري',
    appHeroLink: 'حمّل تطبيق زين تايرز',
    appEyebrow: 'تطبيق زين تايرز',
    appTitleA: 'نجدة على الطريق وحجوزات',
    appTitleB: 'وإطارات على هاتفك.',
    appDesc: 'اطلب النجدة، احجز خدمة، أو اطلب الإطارات والجنوط والزيوت والبطاريات، في أي وقت ومن أي مكان في لبنان.',
    appFeatures: [
      { title: 'نجدة بلمسة واحدة', text: 'ننبّه كل الفنيين في الوقت نفسه، وتتابع وصول فنيّك على الخريطة.' },
      { title: 'احجز خدمة 24/7', text: 'اختر أي وقت. نحن مفتوحون على مدار الساعة.' },
      { title: 'إطارات، جنوط، زيوت وبطاريات', text: 'استلام مجاني من المحل، أو توصيل مجاني إلى أي مكان في لبنان.' },
      { title: 'دفع آمن بالبطاقة', text: 'فيزا وماستركارد بمعالجة آمنة. لا نرى بيانات بطاقتك أبداً.' },
    ],
    appStoreSmall: 'حمّله من',
    playSmall: 'احصل عليه من',
    storeSoon: 'قريباً على',
    appFree: 'تحميل مجاني لأجهزة آيفون وأندرويد.',
    appFreeIos: 'مجاني على آيفون الآن، وقريباً على أندرويد.',
    appScanTitle: 'امسح للتحميل',
    appScanText: 'وجّه كاميرا هاتفك إلى الرمز.',
    privacyLink: 'سياسة الخصوصية',
    privacy: {
      eyebrow: 'تطبيق زين تايرز',
      title: 'سياسة الخصوصية',
      lede: 'كيف يجمع تطبيق زين تايرز معلوماتك ويستخدمها ويحذفها.',
      sections: [
        {
          heading: '1. المعلومات التي نجمعها',
          body: 'نجمع المعلومات التي تقدّمها لنا (مثل اسمك وبريدك الإلكتروني ورقم هاتفك وعنوان التوصيل ومعلومات سيارتك) والمعلومات التي تنشأ أثناء استخدامك للتطبيق، مثل الطلبات وحجوزات الخدمة.',
        },
        {
          heading: '2. كيف نستخدمها',
          body: 'نستخدم معلوماتك لإنشاء حسابك وإدارته، ومعالجة الطلبات والحجوزات، وتقديم الدعم، وتحسين التطبيق. وقد نتواصل معك بخصوص طلباتك ومواعيدك.',
        },
        {
          heading: '3. مزوّدو تسجيل الدخول',
          body: 'إذا سجّلت الدخول عبر Apple أو Google أو الهاتف أو البريد الإلكتروني، نتلقّى من ذلك المزوّد معلومات أساسية عن حسابك للتعرّف عليك. ولا نتلقّى كلمة المرور الخاصة بك لدى المزوّد.',
        },
        {
          heading: '4. المشاركة',
          body: 'لا نبيع معلوماتك الشخصية. نشاركها فقط مع مزوّدي الخدمات الذين يساعدوننا في تشغيل التطبيق (مثل مزوّدي الدفع والاستضافة والرسائل) وعندما يفرض القانون ذلك.',
        },
        {
          heading: '5. الاحتفاظ بالبيانات',
          body: 'نحتفظ بمعلوماتك طالما أن حسابك نشط. عند حذف حسابك، نحتفظ بسجلات الطلبات والمدفوعات والحجوزات السابقة لأغراض المحاسبة والالتزامات القانونية، بعد إزالة اسمك ورقم هاتفك وملاحظاتك وموقعك الدقيق منها.',
        },
        {
          heading: '6. خياراتك',
          body: 'يمكنك مراجعة ملفك الشخصي وتعديله في التطبيق. ويمكنك حذف حسابك في أي وقت من الملف الشخصي ← حذف الحساب، فيُحذف حسابك وملفك الشخصي وصورتك وسياراتك المحفوظة نهائياً. كما يمكنك أن تطلب منا حذفه بالتواصل معنا.',
        },
        {
          heading: '7. الأمان',
          body: 'نتّخذ تدابير معقولة لحماية معلوماتك، لكن لا توجد وسيلة نقل أو تخزين آمنة تماماً.',
        },
      ],
      contactHeading: '8. التواصل',
      contactBody: 'لأي أسئلة أو طلبات تتعلّق بالخصوصية، تواصل مع زين تايرز:',
      deleteHeading: 'حذف حسابك',
      deleteSteps: ['افتح تطبيق زين تايرز وسجّل الدخول.', 'اذهب إلى الملف الشخصي ← حذف الحساب وأكّد.'],
      deleteWhat: 'يُحذف حسابك وملفك الشخصي وصورتك وسياراتك المحفوظة فوراً. ونحتفظ بسجلات الطلبات والمدفوعات والحجوزات السابقة لأغراض المحاسبة، من دون اسمك أو رقم هاتفك أو ملاحظاتك أو موقعك الدقيق.',
      deleteNoApp: 'لا يمكنك استخدام التطبيق؟ تواصل معنا عبر واتساب أو البريد الإلكتروني من رقم الهاتف أو البريد المسجّل في حسابك، وسنحذفه لك.',
    },
    termsLink: 'شروط الخدمة',
    terms: {
      eyebrow: 'تطبيق زين تايرز',
      title: 'شروط الخدمة',
      lede: 'قواعد استخدام تطبيق زين تايرز والخدمات التي تحجزها من خلاله.',
      updated: 'آخر تحديث: 25 تشرين الثاني 2026',
      sections: [
        {
          heading: '1. حول هذه الشروط',
          body: 'تطبيق زين تايرز تديره مؤسسة زين تايرز في عمشيت، لبنان («نحن»). بإنشائك حساباً أو استخدامك للتطبيق، فإنك توافق على هذه الشروط وعلى سياسة الخصوصية الخاصة بنا. إذا كنت لا توافق عليها، يُرجى عدم استخدام التطبيق.',
        },
        {
          heading: '2. حسابك',
          body: 'يمكنك تسجيل الدخول عبر Apple أو Google أو رقم الهاتف أو البريد الإلكتروني. حافظ على أمان وسيلة تسجيل الدخول، فأنت مسؤول عمّا يحدث في حسابك. قدّم معلومات صحيحة، خاصة رقم هاتفك، لأن الفنيين وسائقي التوصيل يستخدمونه للتواصل معك. حسابات الفنيين مخصّصة لموظفي زين تايرز ونحن من يُنشئها. يمكنك حذف حسابك في أي وقت من الملف الشخصي ← حذف الحساب.',
        },
        {
          heading: '3. طلب المساعدة على الطريق (SOS)',
          body: 'يُرسل طلب SOS تنبيهاً إلى فنيّينا المتاحين، ويأتي أول من يقبله إلى الموقع الذي يشاركه هاتفك. أوقات الوصول تقديرية وتعتمد على المسافة وحركة السير وتوفّر الفنيين، ولا يمكننا ضمان توفّر فنيّ في كل لحظة. في حال وقوع حادث مع إصابات أو أي حالة طبية طارئة، اتصل أولاً بخدمات الطوارئ (الصليب الأحمر 140، قوى الأمن الداخلي 112، الدفاع المدني 125). يحدّد الفني سعر خدمة SOS في الموقع وتدفعه له مباشرة. يحصل العملاء المسجّلون على خصم SOS المعروض في التطبيق عند إرسال الطلب. إذا لم تعد بحاجة إلى المساعدة، ألغِ الطلب من التطبيق فوراً.',
        },
        {
          heading: '4. حجوزات الخدمة',
          body: 'الحجز هو طلب لموعد محدّد، ويُؤكَّد عندما يقبله أحد الفنيين. يعتمد السعر النهائي على العمل المُنجَز، ويُحدَّد عند انتهاء العمل ويُدفع مباشرة. يمكنك إلغاء الحجز من التطبيق قبل موعده. إذا لم تتمكّن من الحضور، يُرجى الإلغاء ليُتاح الموعد لشخص آخر.',
        },
        {
          heading: '5. طلبات المتجر والدفع',
          body: 'الأسعار بالدولار الأميركي وتُعرض قبل الدفع. تتمّ معالجة الدفع بالبطاقة عبر مزوّد الدفع لدينا، areeba، ولا نرى رقم بطاقتك الكامل ولا نخزّنه. يُؤكَّد الطلب عند نجاح الدفع. الكميات محدودة، وإذا تعذّر علينا تنفيذ طلب ما، نلغيه ونعيد المبلغ إلى بطاقتك. يمكنك استلام طلبك من المحل أو توصيله داخل لبنان؛ أوقات التوصيل تقديرية، وأي رسوم توصيل تُعرض قبل الدفع.',
        },
        {
          heading: '6. المشاكل واسترداد المبالغ',
          body: 'إذا كانت هناك مشكلة في طلب أو في عمل منجز، تواصل معنا وسنعالجها معك. تُعاد المبالغ المدفوعة بالبطاقة إلى البطاقة نفسها، وتعتمد مدة ظهورها على مصرفك.',
        },
        {
          heading: '7. الاستخدام المقبول',
          body: 'لا تُسئ استخدام التطبيق، ويشمل ذلك إرسال طلبات SOS كاذبة، أو إجراء حجوزات أو طلبات وهمية، أو الإساءة إلى الفنيين أو الموظفين، أو محاولة اختراق أمان التطبيق أو الالتفاف عليه. قد نعلّق أو نحذف الحسابات التي تقوم بذلك.',
        },
        {
          heading: '8. التغييرات',
          body: 'قد نغيّر أجزاء من التطبيق أو نوقفها مؤقتاً أو نهائياً، وقد نحدّث الأسعار والمنتجات وهذه الشروط. عند تغيير هذه الشروط، نحدّث التاريخ في أعلى هذه الصفحة. استمرارك في استخدام التطبيق بعد التغيير يعني قبولك للشروط المحدّثة.',
        },
        {
          heading: '9. المسؤولية',
          body: 'يُقدَّم التطبيق «كما هو». وبالقدر الذي يسمح به القانون اللبناني، لا نتحمّل المسؤولية عن الخسائر غير المباشرة (مثل الوقت أو الدخل الضائع) الناتجة عن استخدام التطبيق أو عن تأخّر وصول الفني إليك. لا شيء في هذه الشروط يحدّ من أي حق لك بموجب قانون حماية المستهلك اللبناني.',
        },
        {
          heading: '10. القانون المطبّق',
          body: 'تخضع هذه الشروط لقوانين لبنان.',
        },
      ],
      contactHeading: '11. التواصل',
      contactBody: 'لأي أسئلة حول هذه الشروط، تواصل مع زين تايرز:',
    },
  }
}

const SHOW_LINE = 0.88
const HIDE_LINE = 0.94
const SHOW_MS = 900
const HIDE_MS = 450
const SHOW_STAGGER_MS = 90
const HIDE_STAGGER_MS = 50
const MAX_STAGGER_STEPS = 5

const REVEAL_FROM = {
  up: () => ({ opacity: 0, translate: '0 2rem' }),
  zoom: () => ({ opacity: 0, scale: '0.94' }),
  start: (dir) => ({ opacity: 0, translate: `${-2 * dir}rem 0` }),
  end: (dir) => ({ opacity: 0, translate: `${2 * dir}rem 0` }),
}

const AT_REST = { opacity: '1', translate: '0px 0px', scale: '1', rotate: '0deg' }

const POP = { opacity: 0, scale: '0.4', rotate: '-25deg' }
const REVEAL_BEATS = [
  { selector: ':scope > .eyebrow', pseudoElement: '::before', from: { scale: '0 1' }, delay: 200, duration: 800, easing: 'out' },
  { selector: ':scope > .service-icon, :scope > .info-icon, :scope > .contact-icon', from: POP, delay: 200, duration: 700, easing: 'spring' },
  { selector: ':scope .stars > .star-icon', from: { scale: '0', rotate: '-25deg' }, delay: 250, step: 60, duration: 500, easing: 'spring' },
]

const readPref = (key) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

const writePref = (key, value) => {
  try {
    localStorage.setItem(key, value)
  } catch {
  }
}

function useSmoothScroll(paused) {
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.09 })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (paused) lenis.stop()
    else lenis.start()
  }, [paused])
}

function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    const onMove = (e) => {
      const card = e.target.closest?.('[data-spotlight]')
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      card.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])
}

function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  const key = ids.join(',')

  useEffect(() => {
    const sections = key.split(',').map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((section) => observer.observe(section))

    const first = sections[0]
    const onScroll = () => {
      if (first && first.getBoundingClientRect().top > window.innerHeight * 0.5) setActive(null)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [key])

  return active
}

function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = document.documentElement
    const rootStyle = getComputedStyle(root)
    const easing = (name) =>
      name === 'in'
        ? 'cubic-bezier(0.4, 0, 1, 1)'
        : rootStyle.getPropertyValue(`--ease-${name}`).trim() || 'ease-out'

    const targets = [...document.querySelectorAll('[data-reveal]')]
    const shown = new Map()
    const running = new Map()

    const animateTo = (el, to, timing, pseudoElement) => {
      const now = getComputedStyle(el, pseudoElement)
      const from = Object.fromEntries(Object.keys(to).map((prop) => [prop, now[prop]]))
      const key = pseudoElement ?? ''
      const slots = running.get(el) ?? {}
      slots[key]?.cancel()
      const anim = el.animate([from, to], { fill: 'both', pseudoElement, ...timing })
      slots[key] = anim
      running.set(el, slots)
      return anim
    }

    const atRest = (pose) => Object.fromEntries(Object.keys(pose).map((prop) => [prop, AT_REST[prop]]))

    const play = (el, visible, delay, instant) => {
      const dir = root.dir === 'rtl' ? -1 : 1
      const hidden = (REVEAL_FROM[el.dataset.reveal] ?? REVEAL_FROM.up)(dir)
      const run = (node, pose, timing, pseudoElement) => {
        const anim = animateTo(node, visible ? atRest(pose) : pose, instant ? { duration: 0 } : timing, pseudoElement)
        if (visible) anim.onfinish = () => anim.cancel()
      }

      run(el, hidden, visible
        ? { duration: SHOW_MS, delay, easing: easing('out') }
        : { duration: HIDE_MS, delay, easing: easing('in') })

      for (const beat of REVEAL_BEATS) {
        el.querySelectorAll(beat.selector).forEach((node, i) => {
          run(node, beat.from, visible
            ? { duration: beat.duration, delay: delay + beat.delay + i * (beat.step ?? 0), easing: easing(beat.easing) }
            : { duration: HIDE_MS * 0.6, delay, easing: easing('in') }, beat.pseudoElement)
        })
      }
    }

    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const entering = []
      const leaving = []

      for (const el of targets) {
        const { top, bottom } = el.getBoundingClientRect()
        const was = shown.get(el)
        let next = was
        if (top < vh * SHOW_LINE) next = true
        else if (top > vh * HIDE_LINE || was === undefined) next = false
        if (next === was) continue

        shown.set(el, next)
        const offscreen = bottom <= 0 || top >= vh
        if (offscreen || (was === undefined && !next)) play(el, next, 0, true)
        else (next ? entering : leaving).push(el)
      }

      entering.forEach((el, i) => play(el, true, Math.min(i, MAX_STAGGER_STEPS) * SHOW_STAGGER_MS))
      leaving.reverse().forEach((el, i) => play(el, false, Math.min(i, MAX_STAGGER_STEPS) * HIDE_STAGGER_MS))
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    root.setAttribute('data-reveal-ready', '')
    window.addEventListener('scroll', schedule, { capture: true, passive: true })
    window.addEventListener('resize', schedule)

    const dirWatch = new MutationObserver(() => {
      shown.forEach((isShown, el) => {
        if (!isShown) play(el, false, 0, true)
      })
    })
    dirWatch.observe(root, { attributes: true, attributeFilter: ['dir'] })

    return () => {
      dirWatch.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule, { capture: true })
      window.removeEventListener('resize', schedule)
      root.removeAttribute('data-reveal-ready')
      running.forEach((slots) => Object.values(slots).forEach((anim) => anim.cancel()))
    }
  }, [])
}

const SECTION_IDS = ['services', 'how-it-works', 'gallery', 'testimonials', 'contact', 'social']

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const noSubscribe = () => () => {}

let currentTransition = null

function withViewTransition(kind, update, onReady) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    update()
    return
  }
  const root = document.documentElement
  root.dataset.vt = kind
  const transition = document.startViewTransition(() => flushSync(update))
  currentTransition = transition
  if (onReady) transition.ready.then(onReady).catch(() => {})
  transition.finished.finally(() => {
    if (currentTransition === transition) delete root.dataset.vt
  })
}

const toWords = (text) => {
  let accent = false
  return text.split(/\s+/).filter(Boolean).map((token) =>
    token.split(/([[\]])/).flatMap((piece) => {
      if (piece === '[') accent = true
      else if (piece === ']') accent = false
      else if (piece) return [{ text: piece, accent }]
      return []
    })
  )
}

const LIT_FROM = 5
const LIT_SPAN = 35
const LIT_WORD = 8

function ScrollLitText({ text, className }) {
  const words = toWords(text)
  return (
    <p className={className}>
      {words.map((parts, i) => {
        const start = LIT_FROM + (i / words.length) * LIT_SPAN
        return (
          <Fragment key={i}>
            {i > 0 && ' '}
            <span className="lit-word" style={{ animationRange: `cover ${start}% cover ${start + LIT_WORD}%` }}>
              {parts.map((part, j) =>
                part.accent ? <span className="lit-accent" key={j}>{part.text}</span> : part.text
              )}
            </span>
          </Fragment>
        )
      })}
    </p>
  )
}

function CountUp({ to, suffix = '', duration = 1600 }) {
  const ref = useRef(null)
  // The pre-built page carries the real number. In the browser it waits at 0 for the count-up,
  // unless motion is reduced.
  const resting = useSyncExternalStore(noSubscribe, () => (prefersReducedMotion() ? to : 0), () => to)
  const [counted, setValue] = useState(null)
  const value = counted ?? resting

  useEffect(() => {
    if (prefersReducedMotion()) return
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1)
          setValue(p === 1 ? to : Math.round(to * (1 - 2 ** (-10 * p))))
          if (p < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 }
    )
    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [to, duration])

  return (
    <span className="stat-value" ref={ref}>
      <span aria-hidden="true">{value}{suffix}</span>
      <span className="visually-hidden">{to}{suffix}</span>
    </span>
  )
}

const WHEEL_FRAMES = { count: 96, width: 800, height: 667, poster: 90 }
const wheelFrameUrl = (i) => `${import.meta.env.BASE_URL}wheel/${String(i).padStart(3, '0')}.webp`

function WheelFrames() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const { count, poster } = WHEEL_FRAMES
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const track = canvas.closest('.story-track')
    const stage = track.firstElementChild
    const frames = []
    let shown = -1
    let raf = 0
    let cancelled = false

    const wanted = () => {
      const style = getComputedStyle(stage)
      if (style.position !== 'sticky') return poster
      const nav = parseFloat(style.top) || 0
      const { top, height } = track.getBoundingClientRect()
      const p = (nav - top) / (height - (window.innerHeight - nav))
      return Math.round(Math.min(1, Math.max(0, p)) * (count - 1))
    }

    const draw = () => {
      raf = 0
      const want = wanted()
      let best = -1
      for (let d = 0; d < count && best < 0; d++) {
        if (frames[want - d]) best = want - d
        else if (frames[want + d]) best = want + d
      }
      if (best < 0 || best === shown) return
      shown = best
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(frames[best], 0, 0, canvas.width, canvas.height)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }

    const load = (i) => {
      const img = new Image()
      img.src = wheelFrameUrl(i)
      return img.decode().then(
        () => {
          if (cancelled) return
          frames[i] = img
          schedule()
        },
        () => {}
      )
    }

    const loadAll = async () => {
      const order = [poster]
      if (!prefersReducedMotion()) {
        for (const stride of [8, 4, 2, 1]) {
          for (let i = 0; i < count; i += stride) if (!order.includes(i)) order.push(i)
        }
      }
      await load(order.shift())
      const worker = async () => {
        while (order.length && !cancelled) await load(order.shift())
      }
      await Promise.all(Array.from({ length: 4 }, worker))
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        loadAll()
      },
      { rootMargin: '150% 0px' }
    )
    observer.observe(track)

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelled = true
      observer.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="wheel-frames"
      width={WHEEL_FRAMES.width}
      height={WHEEL_FRAMES.height}
      aria-hidden="true"
    />
  )
}

const initials = (name) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

const VALUE_ICONS = [ShieldCheck, HandCoins, Clock]

function AboutPage({ t, language, urls, onWhatsApp }) {
  const quote = REVIEWS[0]

  return (
    <main className="about-page">
      <section className="about-hero">
        <span className="about-watermark" aria-hidden="true">{OWNER.since}</span>
        <div className="about-hero-text">
          <a href={urls.home} className="about-back">
            <ArrowLeft size={18} aria-hidden="true" />
            {t.backHome}
          </a>
          <span className="eyebrow">{t.aboutEyebrow}</span>
          <h1 className="about-name">
            {t.ownerFirst} <span>{t.ownerLast}</span>
          </h1>
          <p className="about-role">{t.ownerRole}</p>
          <p className="about-lede">{t.aboutLede}</p>
          <div className="about-socials" role="group" aria-label={t.ownerFollow}>
            <a href={OWNER.instagram} target="_blank" rel="noopener noreferrer" className="about-social instagram">
              <InstagramLogo size={20} />
              <span>{t.instagram}</span>
            </a>
            <a href={OWNER.facebook} target="_blank" rel="noopener noreferrer" className="about-social facebook">
              <FacebookLogo size={20} />
              <span>{t.facebook}</span>
            </a>
          </div>
        </div>
        <div className="about-portrait">
          <div className="about-frame">
            <img src={ownerPhoto} alt={t.ownerName} width="823" height="822" fetchPriority="high" />
          </div>
          <p className="about-badge">
            <small>{t.aboutSince}</small>
            <strong>{OWNER.since}</strong>
          </p>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story-head" data-reveal>
          <span className="eyebrow">{t.aboutStoryEyebrow}</span>
          <h2>{t.aboutStoryTitle}</h2>
        </div>
        <div className="about-story-body">
          {t.aboutBio.map((paragraph) => (
            <p key={paragraph} data-reveal>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="about-numbers">
        <div className="stats">
          <div className="stat" data-reveal>
            <CountUp to={new Date().getFullYear() - OWNER.since} suffix="+" />
            <span className="stat-label">{t.aboutYears}</span>
          </div>
          <div className="stat" data-reveal>
            <span className="stat-value">{OWNER.since}</span>
            <span className="stat-label">{t.aboutStarted}</span>
          </div>
          <div className="stat" data-reveal>
            <span className="stat-value" dir="ltr">24/7</span>
            <span className="stat-label">{t.aboutOpen}</span>
          </div>
        </div>
      </section>
      <section className="about-values">
        <div className="services-track">
          <div className="services-stage">
            <div className="section-header" data-reveal>
              <span className="eyebrow">{t.valuesEyebrow}</span>
              <h2>{t.valuesTitle}</h2>
            </div>
            <div className="services-grid">
              {t.values.map((value, i) => {
                const Icon = VALUE_ICONS[i]
                return (
                  <div className="service-deal" key={value.title}>
                    <div className="service-card" data-reveal data-spotlight>
                      <span className="service-icon"><Icon size={28} aria-hidden="true" /></span>
                      <h3>{value.title}</h3>
                      <p>{value.text}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <figure className="about-quote" data-reveal>
        <Quote size={44} className="about-quote-mark" aria-hidden="true" />
        <blockquote>{language === 'ar' ? quote.ar : quote.en}</blockquote>
        <figcaption>
          <strong>{quote.author}</strong>
          {' · '}
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">{t.googleReview}</a>
        </figcaption>
      </figure>

      <section className="about-cta" data-reveal="zoom">
        <h2>{t.aboutCtaTitle}</h2>
        <p>{t.location}</p>
        <div className="about-cta-buttons">
          <a href={`${urls.home}#contact`} className="btn btn-light">
            {t.contactBtn}
            <ArrowRight size={20} className="btn-arrow" aria-hidden="true" />
          </a>
          <button className="btn btn-secondary" onClick={onWhatsApp}>
            <MessageCircle size={20} aria-hidden="true" />
            {t.whatsappBtn}
          </button>
        </div>
      </section>
    </main>
  )
}

function PrivacyPage({ t, urls }) {
  const p = t.privacy
  return (
    <main className="privacy-page">
      <a href={urls.home} className="privacy-back">
        <ArrowLeft size={18} aria-hidden="true" />
        {t.backHome}
      </a>
      <span className="eyebrow">{p.eyebrow}</span>
      <h1>{p.title}</h1>
      <p className="privacy-lede">{p.lede}</p>

      {p.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          <p>{s.body}</p>
        </section>
      ))}

      <section>
        <h2>{p.contactHeading}</h2>
        <p>{p.contactBody}</p>
        <ul className="privacy-contact">
          <li>
            <a href={`https://wa.me/${PHONE.e164}`} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" />
              <span dir="ltr">{PHONE.intl}</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${EMAIL.support}`}>
              <Mail size={18} aria-hidden="true" />
              <span>{EMAIL.support}</span>
            </a>
          </li>
        </ul>
      </section>

      <section id="delete-account" className="privacy-delete">
        <h2>{p.deleteHeading}</h2>
        <ol>
          {p.deleteSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>{p.deleteWhat}</p>
        <p>{p.deleteNoApp}</p>
      </section>
    </main>
  )
}

function TermsPage({ t, urls }) {
  const p = t.terms
  return (
    <main className="privacy-page">
      <a href={urls.home} className="privacy-back">
        <ArrowLeft size={18} aria-hidden="true" />
        {t.backHome}
      </a>
      <span className="eyebrow">{p.eyebrow}</span>
      <h1>{p.title}</h1>
      <p className="privacy-lede">{p.lede}</p>
      <p className="privacy-updated">{p.updated}</p>

      {p.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          <p>{s.body}</p>
        </section>
      ))}

      <section>
        <h2>{p.contactHeading}</h2>
        <p>{p.contactBody}</p>
        <ul className="privacy-contact">
          <li>
            <a href={`https://wa.me/${PHONE.e164}`} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" />
              <span dir="ltr">{PHONE.intl}</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${EMAIL.support}`}>
              <Mail size={18} aria-hidden="true" />
              <span>{EMAIL.support}</span>
            </a>
          </li>
        </ul>
      </section>
    </main>
  )
}

function App({ path = window.location.pathname }) {
  const IS_ABOUT = isPage(path, 'about')
  const IS_PRIVACY = isPage(path, 'privacy')
  const IS_TERMS = isPage(path, 'terms')
  const IS_SUBPAGE = IS_ABOUT || IS_PRIVACY || IS_TERMS
  const [darkMode, setDarkMode] = useState(() => {
    const saved = readPref('zt-theme')
    if (saved) return saved === 'dark'
    return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [scrolled, setScrolled] = useState(false)
  const language = isArabicPath(path) ? 'ar' : 'en'
  const otherLanguage = language === 'ar' ? 'en' : 'ar'
  const urls = urlsFor(language)
  const [menuOpen, setMenuOpen] = useState(false)
  const t = translations[language]
  const activeSection = useActiveSection(SECTION_IDS)
  useScrollReveal()
  useSmoothScroll(menuOpen)
  useSpotlight()

  const toggleTheme = (e) => {
    writePref('zt-theme', darkMode ? 'light' : 'dark')
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    withViewTransition('theme', () => setDarkMode(!darkMode), () => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' }
      )
    })
  }

  const homeHref = IS_SUBPAGE ? urls.home : '#top'
  const navItems = [
    { href: homeHref, label: t.home },
    { href: urls.about, label: t.about },
    { href: `${urls.home}#services`, label: t.services },
    { href: `${urls.home}#gallery`, label: t.gallery },
    { href: `${urls.home}#testimonials`, label: t.reviews },
    { href: `${urls.home}#contact`, label: t.contact },
    { href: `${urls.home}#social`, label: t.followUs },
  ]
  const isActive = (href) => {
    if (IS_ABOUT) return href === urls.about
    if (IS_PRIVACY || IS_TERMS) return false
    return activeSection ? href === `${urls.home}#${activeSection}` : href === homeHref
  }
  const navLinkProps = (href) => ({
    className: isActive(href) ? 'active' : undefined,
    'aria-current': isActive(href) ? (IS_ABOUT ? 'page' : 'true') : undefined,
  })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (IS_ABOUT || !window.location.hash) return
    document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView()
  }, [IS_ABOUT])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 769px)')
    const onChange = (e) => {
      if (e.matches) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onChange)
    document.body.classList.add('menu-open')
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onChange)
      document.body.classList.remove('menu-open')
    }
  }, [menuOpen])

  useLayoutEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
  }, [darkMode])

  useLayoutEffect(() => {
    if (language === 'ar') {
      document.documentElement.setAttribute('dir', 'rtl')
      document.documentElement.lang = 'ar'
    } else {
      document.documentElement.setAttribute('dir', 'ltr')
      document.documentElement.lang = 'en'
    }
  }, [language])

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hi Zein Tyres! I need tire services.')
    window.open(`https://wa.me/${PHONE.e164}?text=${message}`, '_blank')
  }

  return (
    <div className="app">
      <header className={`navbar ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <div className="navbar-container">
          <a href={homeHref} className="logo-section" onClick={() => setMenuOpen(false)}>
            <img src={darkMode ? logoDark : logoLight} alt="Zein Tyres Logo" className="logo" />
            <h1 className="brand-name">Zein Tyres</h1>
          </a>
          <nav className="nav-links">
            {navItems.map(({ href, label }) => (
              <a key={href} href={href} {...navLinkProps(href)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="navbar-buttons">
            {/* Goes to this page's address in the other language. The choice is remembered, and
                the English pages send a visitor who chose Arabic to the Arabic address. */}
            <a
              className="language-toggle"
              href={otherLanguagePath(path, language)}
              hrefLang={otherLanguage}
              lang={otherLanguage}
              onClick={() => writePref('zt-lang', otherLanguage)}
            >
              {language === 'en' ? 'العربية' : 'EN'}
            </a>
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={darkMode ? t.lightModeLabel : t.darkModeLabel}
            >
              {darkMode ? <Sun size={22} /> : <Moon size={22} />}
            </button>
            <button
              className="nav-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        <nav id="mobile-nav" className="mobile-nav" hidden={!menuOpen}>
          {navItems.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              {...navLinkProps(href)}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="scroll-progress" aria-hidden="true" />
      </header>
      {menuOpen && (
        <button
          className="nav-scrim"
          onClick={() => setMenuOpen(false)}
          aria-label={t.closeMenu}
          tabIndex={-1}
        />
      )}

      {IS_ABOUT ? (
        <AboutPage t={t} language={language} urls={urls} onWhatsApp={handleWhatsApp} />
      ) : IS_PRIVACY ? (
        <PrivacyPage t={t} urls={urls} />
      ) : IS_TERMS ? (
        <TermsPage t={t} urls={urls} />
      ) : (
        <>
          <section className="hero">
            <div className="hero-content">
              <p className="hero-pill">
                <span className="live-dot" aria-hidden="true" />
                {t.liveNow}
              </p>
              <h2 className="hero-subtitle">{t.welcome}</h2>
              <h1 className="hero-title">Zein Tyres</h1>
              <p className="hero-tagline">{t.tagline}</p>
              <p className="hero-description">
                {t.description}
                <br />
                <strong>{t.hours24}</strong>
              </p>
              <div className="hero-buttons">
                <a href="#contact" className="btn btn-primary">
                  {t.contactBtn}
                  <ArrowRight size={20} className="btn-arrow" aria-hidden="true" />
                </a>
                <button className="btn btn-secondary" onClick={handleWhatsApp}>
                  <MessageCircle size={20} aria-hidden="true" />
                  {t.whatsappBtn}
                </button>
              </div>
              <HeroAppLink t={t} />
              <p className="location-badge">
                <MapPin size={18} aria-hidden="true" />
                {t.location}
              </p>
            </div>
            <div className="hero-visual">
              <div className="hero-image">
                <img src={shopPhoto} alt="Zein Tyres Shop" width="1024" height="768" fetchPriority="high" />
              </div>
            </div>
          </section>
          <section className="quick-info" data-reveal="zoom">
            <div className="info-card" data-reveal>
              <span className="info-icon"><Clock size={26} aria-hidden="true" /></span>
              <h3>{t.open24}</h3>
              <p>{t.alwaysReady}</p>
            </div>
            <div className="info-card" data-reveal>
              <span className="info-icon"><Phone size={26} aria-hidden="true" /></span>
              <h3><a href={`tel:+${PHONE.e164}`} className="info-link" dir="ltr">{PHONE.local}</a></h3>
              <p>{t.callWhatsapp}</p>
            </div>
            <div className="info-card" data-reveal>
              <span className="info-icon"><Mail size={26} aria-hidden="true" /></span>
              <h3>{t.emailUs}</h3>
              <p><a href={`mailto:${EMAIL.info}`} className="info-link">{EMAIL.info}</a></p>
            </div>
            <div className="info-card" data-reveal>
              <span className="info-icon"><Truck size={26} aria-hidden="true" /></span>
              <h3>{t.roadsideService}</h3>
              <p>{t.weComeToYou}</p>
            </div>
          </section>
          <AppPromo t={t} />
          <section className="statement">
            <ScrollLitText text={t.statement} className="statement-text" />
            <div className="stats">
              <div className="stat" data-reveal>
                <CountUp to={24} />
                <span className="stat-label">{t.statHours}</span>
              </div>
              <div className="stat" data-reveal>
                <CountUp to={7} />
                <span className="stat-label">{t.statDays}</span>
              </div>
              <div className="stat" data-reveal>
                <CountUp to={6} />
                <span className="stat-label">{t.statServices}</span>
              </div>
            </div>
          </section>
          <section id="services" className="services">
            <div className="services-track">
              <div className="services-stage">
                <div className="section-header" data-reveal>
                  <span className="eyebrow">{t.servicesEyebrow}</span>
                  <h2>{t.ourServices}</h2>
                  <p>{t.servicesDesc}</p>
                </div>
                <div className="services-grid">
                  {[
                    [Tag, t.tireSales, t.tireSalesDesc],
                    [Hammer, t.tireRepairs, t.tireRepairsDesc],
                    [Gauge, t.maintenance, t.maintenanceDesc],
                    [Crosshair, t.wheelAlignment, t.wheelAlignmentDesc],
                    [Disc, t.rimSales, t.rimSalesDesc],
                    [Cog, t.rimRepairs, t.rimRepairsDesc],
                  ].map(([Icon, title, desc]) => (
                    <div className="service-deal" key={title}>
                      <div className="service-card" data-reveal data-spotlight>
                        <span className="service-icon"><Icon size={28} aria-hidden="true" /></span>
                        <h3>{title}</h3>
                        <p>{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
          <section id="how-it-works" className="story">
            <div className="story-track">
              <div className="story-stage">
                <div className="section-header story-header" data-reveal>
                  <span className="eyebrow">{t.storyEyebrow}</span>
                  <h2>{t.storyTitle}</h2>
                </div>
                <div className="story-visual">
                  <WheelFrames />
                </div>
                <ol className="story-steps">
                  {t.storySteps.map((step, i) => (
                    <li className="story-step" key={i}>
                      <span className="story-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </li>
                  ))}
                </ol>
                <div className="story-progress" aria-hidden="true">
                  {t.storySteps.map((step) => <span key={step.title} />)}
                </div>
              </div>
            </div>
          </section>
          <section id="gallery" className="gallery">
            <div className="section-header" data-reveal>
              <span className="eyebrow">{t.galleryEyebrow}</span>
              <h2>{t.ourShop}</h2>
              <p>{t.shopDesc}</p>
            </div>
            <div className="gallery-grid">
              <div className="gallery-item">
                <img src={shopPhoto} alt="Shop Interior" loading="lazy" decoding="async" />
                <p>{t.professionalSetup}</p>
              </div>
            </div>
          </section>
          <section id="testimonials" className="testimonials">
            <div className="section-header" data-reveal>
              <span className="eyebrow">{t.reviewsEyebrow}</span>
              <h2>{t.customerReviews}</h2>
              <p>{t.reviewsDesc}</p>
            </div>
            <div className="testimonials-scroll" tabIndex={0} data-lenis-prevent>
              {REVIEWS.map((review) => (
                <figure className="testimonial-card" key={review.author} data-reveal data-spotlight>
                  <div className="testimonial-top">
                    <div className="stars" aria-label={`${review.rating} / 5`}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={18}
                          className={star <= review.rating ? 'star-icon' : 'star-icon star-empty'}
                          fill={star <= review.rating ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>
                    <Quote size={32} className="quote-mark" aria-hidden="true" />
                  </div>
                  <blockquote>{language === 'ar' ? review.ar : review.en}</blockquote>
                  <figcaption className="author">
                    <span className="avatar" aria-hidden="true">{initials(review.author)}</span>
                    <span className="author-text">
                      <strong>{review.author}</strong>
                      <small>{t.googleReview}</small>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="reviews-link" data-reveal>
              <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
                {t.seeAllReviews}
              </a>
            </p>
          </section>
          <section id="faq" className="faq">
            <div className="section-header" data-reveal>
              <span className="eyebrow">{t.faqEyebrow}</span>
              <h2>{t.faqTitle}</h2>
              <p>{t.faqDesc}</p>
            </div>
            <div className="faq-list">
              {t.faqs.map(({ q, a }) => (
                <details className="faq-item" key={q} data-reveal>
                  <summary>
                    <span>{q}</span>
                    <Plus size={20} className="faq-icon" aria-hidden="true" />
                  </summary>
                  <p>
                    {a.split('{phone}').map((part, i) => (
                      <Fragment key={i}>
                        {i > 0 && <a href={`tel:+${PHONE.e164}`} dir="ltr">{PHONE.intl}</a>}
                        {part}
                      </Fragment>
                    ))}
                  </p>
                </details>
              ))}
            </div>
          </section>
          <section id="contact" className="contact">
            <div className="section-header" data-reveal>
              <span className="eyebrow">{t.contactEyebrow}</span>
              <h2>{t.getInTouch}</h2>
              <p>{t.helpDesc}</p>
            </div>
            <div className="contact-container">
              <div className="contact-info">
                <div className="contact-item" data-reveal="start" data-spotlight>
                  <span className="contact-icon"><Phone size={22} aria-hidden="true" /></span>
                  <div className="contact-text">
                    <h3>{t.phoneLabel}</h3>
                    <a href={`tel:+${PHONE.e164}`} dir="ltr">{PHONE.local}</a>
                  </div>
                </div>
                <div className="contact-item" data-reveal="start" data-spotlight>
                  <span className="contact-icon"><MessageCircle size={22} aria-hidden="true" /></span>
                  <div className="contact-text">
                    <h3>{t.whatsappLabel}</h3>
                    <button onClick={handleWhatsApp} className="link-button" dir="ltr">
                      {PHONE.intl}
                    </button>
                  </div>
                </div>
                <div className="contact-item" data-reveal="start" data-spotlight>
                  <span className="contact-icon"><Mail size={22} aria-hidden="true" /></span>
                  <div className="contact-text">
                    <h3>{t.emailLabel}</h3>
                    <a href={`mailto:${EMAIL.info}`}>{EMAIL.info}</a>
                  </div>
                </div>
                <div className="contact-item" data-reveal="start" data-spotlight>
                  <span className="contact-icon"><LifeBuoy size={22} aria-hidden="true" /></span>
                  <div className="contact-text">
                    <h3>{t.supportLabel}</h3>
                    <a href={`mailto:${EMAIL.support}`}>{EMAIL.support}</a>
                  </div>
                </div>
                <div className="contact-item" data-reveal="start" data-spotlight>
                  <span className="contact-icon"><MapPin size={22} aria-hidden="true" /></span>
                  <div className="contact-text">
                    <h3>{t.locationLabel}</h3>
                    <p>{t.amchitLeb}<br />{t.facingMcDonald}</p>
                  </div>
                </div>
                <div className="contact-item" data-reveal="start" data-spotlight>
                  <span className="contact-icon"><Clock size={22} aria-hidden="true" /></span>
                  <div className="contact-text">
                    <h3>{t.hoursLabel}</h3>
                    <p>{t.open24}<br />{t.alwaysReady}</p>
                  </div>
                </div>
              </div>
              <div className="map-container" data-reveal="end">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3281.5235848748753!2d35.59088!3d34.13333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151f5db3b7c5d5ad%3A0xf90bd77fcc58d36a!2sZein%20Tyres!5e0!3m2!1sen!2slb!4v1"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Zein Tyres Location"
                ></iframe>
              </div>
            </div>
          </section>
          <section id="social" className="social-media">
            <div className="section-header" data-reveal>
              <span className="eyebrow">{t.socialEyebrow}</span>
              <h2>{t.followUs}</h2>
              <p>{t.socialDesc}</p>
            </div>
            <div className="social-links">
              <a href="https://www.facebook.com/profile.php?id=61593747883398" target="_blank" rel="noopener noreferrer" data-reveal className="social-link facebook">
                <FacebookLogo size={40} />
                <span>{t.facebook}</span>
              </a>
              <a href="https://www.instagram.com/zein_tyres/" target="_blank" rel="noopener noreferrer" data-reveal className="social-link instagram">
                <InstagramLogo size={40} />
                <span>{t.instagram}</span>
              </a>
              <a href="https://www.tiktok.com/@zein.tires" target="_blank" rel="noopener noreferrer" data-reveal className="social-link tiktok">
                <TikTokLogo size={40} />
                <span>{t.tiktok}</span>
              </a>
            </div>
          </section>
        </>
      )}

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src={logoDark} alt="" width="56" height="48" loading="lazy" />
              <span>Zein Tyres</span>
            </div>
            <p>{t.professionalService}</p>
            <p className="footer-live">
              <span className="live-dot" aria-hidden="true" />
              {t.liveNow}
            </p>
          </div>
          <nav className="footer-col" aria-label={t.quickLinks}>
            <h3>{t.quickLinks}</h3>
            {navItems.map(({ href, label }) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
          <div className="footer-col">
            <h3>{t.contact}</h3>
            <a href={`tel:+${PHONE.e164}`} dir="ltr">{PHONE.local}</a>
            <a href={`mailto:${EMAIL.info}`}>{EMAIL.info}</a>
            <span>{t.facingMcDonald}<br />{t.amchitLeb}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t.copyright}</p>
          <p>
            <a href={urls.terms}>{t.termsLink}</a>
            {' · '}
            <a href={urls.privacy}>{t.privacyLink}</a>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
