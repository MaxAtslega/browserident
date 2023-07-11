import Base64 from './Base64'

/**
 * This function gathers various details about the user's browser and system
 *
 * @returns {string}
 */
function getBrowserDetails () {
  const userAgent = parseUserAgent()
  const platform = navigator.platform
  const language = navigator.language
  const hardwareConcurrency = navigator.hardwareConcurrency
  const maxTouchPoints = navigator.maxTouchPoints
  const height = window.screen.height
  const width = window.screen.width
  const devicePixelRatio = window.devicePixelRatio

  return [
    userAgent,
    platform,
    language,
    hardwareConcurrency,
    maxTouchPoints,
    height,
    width,
    devicePixelRatio
  ].join('-')
}

/**
 * Parses the user agent string.
 *
 * @returns {string} The parsed user agent string, or the entire string if it doesn't match the expected format.
 */
function parseUserAgent () {
  const userAgent = navigator.userAgent
  // Match <product>/<product-version> (<system-information>)
  const match = userAgent.match(/^(.*?)\/(.*?)\s\((.*?)\)/)

  if (match) {
    return `${match[1]}/${match[2]}-(${match[3]})`
  } else {
    return userAgent
  }
}

/**
 * Generates a hashed footprint
 *
 * @returns {string} The hashed footprint.
 */
export function createBase64Footprint () {
  const browserDetails = getBrowserDetails()

  return Base64.encode(browserDetails).toString()
}
