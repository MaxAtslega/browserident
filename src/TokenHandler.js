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
   * @param {object} endpoint - The endpoint configuration.
   * @param {string} endpoint.url - The URL to fetch the data from.
   * @param {object} [endpoint.headers] - Additional headers for the request.
   * @param {object} [endpoint.body] - The request body.
   * @returns The approval data response from the backend.
   * @static
   * @async
   */
  static async getApprovalData (endpoint = { url: 'https://backend/browserData', headers: {}, body: {} }) {
    let response = null

    await fetch(endpoint.url, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...endpoint.headers
      },
      method: 'GET',
      body: JSON.stringify({ ...endpoint.body })
    })
      .then(response => response.json())
      .then(data => { response = data })
      .catch((error) => {
        console.error(error)
      })

    if ('hash' in response && 'expires' in response && typeof response.expires === 'number') {
      this._scStorage.write(this._TOKEN_NAME, response.hash, { expires: response.expires })

      return response
    }

    return response
  }

  /**
   * Sends approval data to the backend.
   * @param {object} endpoint - The endpoint configuration.
   * @param {string} endpoint.url - The URL to send the data to.
   * @param {object} [endpoint.headers] - Additional headers for the request.
   * @param {object} [endpoint.body] - The request body.
   * @returns The response from the backend.
   * @static
   * @async
   */
  static async setApprovalData (endpoint = { url: 'https://backend/browserData', headers: {}, body: {} }) {
    const browserDetails = getBrowserDetails()
    let response = null

    await fetch(endpoint.url, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...endpoint.headers
      },
      method: 'POST',
      body: JSON.stringify({ ...browserDetails, ...endpoint.body })
    })
      .then(response => response.json())
      .then(data => { response = data })
      .catch((error) => {
        console.error(error)
      })

    return response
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
