import { APP_STORES, storeForDevice } from './appStores.js'

const store = storeForDevice()
const target = store && APP_STORES[store].live ? APP_STORES[store].url : `${import.meta.env.BASE_URL}#app`

window.location.replace(target)
