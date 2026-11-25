export const APP_STORES = {
  ios: {
    live: false,
    url: 'https://apps.apple.com/app/id6802574620',
  },
  android: {
    live: false,
    url: 'https://play.google.com/store/apps/details?id=com.zeintyres.app',
  },
}

export const APP_LINK = 'https://www.zeintyres.com/app/'

export const ANY_STORE_LIVE = APP_STORES.ios.live || APP_STORES.android.live

export function storeForDevice() {
  if (typeof navigator === 'undefined') return null
  const ua = navigator.userAgent || ''
  if (/iPhone|iPad|iPod/i.test(ua)) return 'ios'
  if (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) return 'ios'
  if (/Android/i.test(ua)) return 'android'
  return null
}
