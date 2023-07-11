import ScStorage from './ScStorage'

class BrowserIdentifierTokenHandler {
  /**
   * The token name used for storing the token.
   * @type {string}
   * @private
   * @static
   */
  static _TOKEN_NAME = 'browser-token'

  /**
   * The storage instance
   * @type {ScStorage}
   * @private
   * @static
   */
  static _scStorage = new ScStorage()

  /**
   * Retrieves approval data from the backend.
   * @param {object} options - The options configuration.
   * @param {string} options.url - The URL to fetch the data from.
   * @param {object} [options.headers] - Additional headers for the request.
   * @param {object} [options.body] - The request body.
   * @returns The approval data response from the backend.
   * @static
   * @async
   */
  static async getApprovalData (options = { url: 'https://backend/browserData', headers: {}, body: {} }) {
    let result = null

    await fetch(options.url, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...options.headers
      },
      method: 'GET',
      body: JSON.stringify({ ...options.body })
    })
      .then(response => response.json())
      .then(data => { result = data })
      .catch((error) => {
        console.error(error)
      })

    if ('hash' in result && 'expires' in result && typeof result.expires === 'number') {
      this._scStorage.write(this._TOKEN_NAME, result.hash, { expires: result.expires })

      return result
    }

    throw new Error()
  }

  /**
   * Sends approval data to the backend.
   * @param {object} options - The options configuration.
   * @param {string} options.url - The URL to send the data to.
   * @param {object} [options.headers] - Additional headers for the request.
   * @param {object} [options.body] - The request body.
   * @returns The response from the backend.
   * @static
   * @async
   */
  static async setApprovalData (options = { url: 'https://backend/browserData', headers: {}, body: {} }) {
    const browserDetails = getBrowserDetails()
    let result = null

    await fetch(options.url, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...options.headers
      },
      method: 'POST',
      body: JSON.stringify({ ...browserDetails, ...options.body })
    })
      .then(res => res.json())
      .then(data => { result = data })
      .catch((error) => {
        console.error(error)
      })

    return result
  }

  /**
   * Retrieves the token from storage.
   * @returns {string|null} The stored token or null if not found or expired.
   * @static
   */
  static getToken () {
    return this._scStorage.read(this._TOKEN_NAME)
  }
}

/**
 * This function gathers various details about the user's browser and system
 *
 * @returns {Object}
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

  return {
    userAgent,
    platform,
    language,
    hardwareConcurrency,
    maxTouchPoints,
    height,
    width,
    devicePixelRatio
  }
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

export default BrowserIdentifierTokenHandler
