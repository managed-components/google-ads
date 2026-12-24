import { Client, ComponentSettings, MCEvent } from '@managed-components/types'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import { eventHandler } from './index'
import { buildRequestParams, setGclAwCookie } from './utils' // Adjust this import to your actual function location

describe('Google Ads MC', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should set the correct _gcl_aw cookie value from _gl parameter', async () => {
    const mockClient = {
      emitter: 'browser',
      userAgent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      language: 'en-GB,en-US;q=0.9,en;q=0.8',
      referer: 'https://google.com',
      ip: '::1',
      title: 'My Website',
      timestamp: 1692890759111,
      url: new URL(
        'http://127.0.0.1:1337/?_gl=1*159xsr*_gcl_aw*CjwKCAjwnK60BhA9EiwAmpHZwxKOtYkUL7L3fXNGpGSuGAY8b9UwJSUBKiAO569CG3wPjFzGvtEcVRoCrVwQAvD_BwE*_ga_N5L9GMND5*MTYzNTENjQzMC40MS4xLjE2MzU%C3%97NTkMTguMA*_fp|c*/VozZE1zRk16cjBOcVIJ'
      ),
      set: vi.fn(),
      get: vi.fn(),
    } as unknown as Client

    setGclAwCookie(mockClient)

    expect(mockClient.set).toHaveBeenCalledWith(
      '_gcl_aw',
      expect.stringMatching(
        /^GCL\.\d+\.CjwKCAjwnK60BhA9EiwAmpHZwxKOtYkUL7L3fXNGpGSuGAY8b9UwJSUBKiAO569CG3wPjFzGvtEcVRoCrVwQAvD_BwE$/
      ),
      { scope: 'infinite' }
    )
  })

  it('should set the correct _gcl_aw cookie value from gclid parameter', async () => {
    const mockClient = {
      emitter: 'browser',
      userAgent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      language: 'en-GB,en-US;q=0.9,en;q=0.8',
      referer: 'https://google.com',
      ip: '::1',
      title: 'My Website',
      timestamp: 1692890759111,
      url: new URL(
        'http://127.0.0.1:1337/?gclid=CjwKCAjwnK60BhA9EiwAmpHZwxKOtYkUL7L3fXNGpGSuGAY8b9UwJSUBKiAO569CG3wPjFzGvtEcVRoCrVwQAvD_BwE'
      ),
      set: vi.fn(),
      get: vi.fn(),
    } as unknown as Client

    setGclAwCookie(mockClient)

    expect(mockClient.set).toHaveBeenCalledWith(
      '_gcl_aw',
      expect.stringMatching(
        /^GCL\.\d+\.CjwKCAjwnK60BhA9EiwAmpHZwxKOtYkUL7L3fXNGpGSuGAY8b9UwJSUBKiAO569CG3wPjFzGvtEcVRoCrVwQAvD_BwE$/
      ),
      { scope: 'infinite' }
    )
  })

  it('should set the correct _gcl_aw cookie value from _gl parameter with _gcl_aw as the last value', async () => {
    const mockClient = {
      emitter: 'browser',
      userAgent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      language: 'en-GB,en-US;q=0.9,en;q=0.8',
      referer: 'https://google.com',
      ip: '::1',
      title: 'My Website',
      timestamp: 1692890759111,
      url: new URL(
        'http://127.0.0.1:1337/?_gl=1*159xsr*_ga_N5L9GMND5*MTYzNTENjQzMC40MS4xLjE2MzU%C3%97NTkMTguMA*_fp|c*/VozZE1zRk16cjBOcVIJ*_gcl_aw*CjwKCAjwnK60BhA9EiwAmpHZwxKOtYkUL7L3fXNGpGSuGAY8b9UwJSUBKiAO569CG3wPjFzGvtEcVRoCrVwQAvD_BwE'
      ),
      set: vi.fn(),
      get: vi.fn(),
    } as unknown as Client

    setGclAwCookie(mockClient)

    expect(mockClient.set).toHaveBeenCalledWith(
      '_gcl_aw',
      expect.stringMatching(
        /^GCL\.\d+\.CjwKCAjwnK60BhA9EiwAmpHZwxKOtYkUL7L3fXNGpGSuGAY8b9UwJSUBKiAO569CG3wPjFzGvtEcVRoCrVwQAvD_BwE$/
      ),
      { scope: 'infinite' }
    )
  })

  it('should set the correct _gcl_aw cookie value from gclid parameter with other query parameters', async () => {
    const mockClient = {
      emitter: 'browser',
      userAgent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      language: 'en-GB,en-US;q=0.9,en;q=0.8',
      referer: 'https://google.com',
      ip: '::1',
      title: 'My Website',
      timestamp: 1692890759111,
      url: new URL(
        'http://127.0.0.1:1337/?utm_source=test&utm_medium=test&gclid=CjwKCAjwnK60BhA9EiwAmpHZwxKOtYkUL7L3fXNGpGSuGAY8b9UwJSUBKiAO569CG3wPjFzGvtEcVRoCrVwQAvD_BwE&utm_campaign=test'
      ),
      set: vi.fn(),
      get: vi.fn(),
    } as unknown as Client

    setGclAwCookie(mockClient)

    expect(mockClient.set).toHaveBeenCalledWith(
      '_gcl_aw',
      expect.stringMatching(
        /^GCL\.\d+\.CjwKCAjwnK60BhA9EiwAmpHZwxKOtYkUL7L3fXNGpGSuGAY8b9UwJSUBKiAO569CG3wPjFzGvtEcVRoCrVwQAvD_BwE$/
      ),
      { scope: 'infinite' }
    )
  })

  describe('buildRequestParams', () => {
    it('moves custom fields into data and keeps known fields as query parameters', () => {
      expect(
        buildRequestParams({
          label: 'AbC-D_efG',
          value: '990',
          currency: 'EUR',
          gcd: '11r1r1r1r5',
          ecomm_pagetype: 'cart',
          ecomm_prodid: '1KN0BFH2501Z',
          ecomm_totalvalue: '990',
          google_business_vertical: 'retail',
        })
      ).toEqual({
        label: 'AbC-D_efG',
        value: '990',
        currency: 'EUR',
        gcd: '11r1r1r1r5',
        data: 'ecomm_pagetype=cart;ecomm_prodid=1KN0BFH2501Z;ecomm_totalvalue=990;google_business_vertical=retail',
      })
    })

    it('escapes separators and joins arrays the way gtag.js does', () => {
      expect(
        buildRequestParams({
          ecomm_prodid: ['a,1', 'b;2', 'c=3'],
          note: 'x=y;z',
        })
      ).toEqual({
        data: 'ecomm_prodid=a\\,1,b\\;2,c\\=3;note=x\\=y\\;z',
      })
    })

    it('keeps a data field set by the user in front of the generated pairs', () => {
      expect(
        buildRequestParams({
          data: 'event=add_to_cart;ecomm_pagetype=cart',
          ecomm_prodid: '1KN0BFH2501Z',
        })
      ).toEqual({
        data: 'event=add_to_cart;ecomm_pagetype=cart;ecomm_prodid=1KN0BFH2501Z',
      })
    })

    it('keeps a data field set by the user when there are no other fields', () => {
      expect(buildRequestParams({ data: 'ecomm_pagetype=home' })).toEqual({
        data: 'ecomm_pagetype=home',
      })
    })

    it('keeps click identifiers and consent fields as query parameters', () => {
      expect(
        buildRequestParams({
          gclid: 'abc',
          gbraid: 'def',
          gpp: 'DBABMA',
          tcfd: '10000',
          npa: '1',
          ecomm_pagetype: 'home',
        })
      ).toEqual({
        gclid: 'abc',
        gbraid: 'def',
        gpp: 'DBABMA',
        tcfd: '10000',
        npa: '1',
        data: 'ecomm_pagetype=home',
      })
    })

    it('keeps a non-string data field the user set', () => {
      expect(buildRequestParams({ data: 42, ecomm_pagetype: 'home' })).toEqual({
        data: '42;ecomm_pagetype=home',
      })
    })

    it('drops a data field that is an object, an array or empty', () => {
      for (const data of [{}, [], ['a;b', 'c'], '']) {
        expect(buildRequestParams({ data, ecomm_pagetype: 'home' })).toEqual({
          data: 'ecomm_pagetype=home',
        })
      }
    })

    it('drops object, null and undefined values from data', () => {
      expect(
        buildRequestParams({
          nested: { id: 1 },
          empty: null,
          missing: undefined,
          kept: 0,
        })
      ).toEqual({ data: 'kept=0' })
    })

    it('omits data when there are no custom fields', () => {
      expect(buildRequestParams({ label: 'abc', value: '1' })).toEqual({
        label: 'abc',
        value: '1',
      })
    })

    it('lets a payload field override a query parameter the component builds', () => {
      expect(
        buildRequestParams({ url: 'https://example.com/override' }, ['url'])
      ).toEqual({ url: 'https://example.com/override' })
    })
  })

  describe('eventHandler', () => {
    const makeClient = () =>
      ({
        url: new URL('https://www.example.com/klarinet/bes/nieuw'),
        title: 'Product page',
        referer: 'https://www.example.com/klarinet/bes/',
        timezoneOffset: -60,
        viewportHeight: 1236,
        viewportWidth: 2245,
        screenHeight: 1440,
        screenWidth: 2560,
        fetch: vi.fn(),
        set: vi.fn(),
        get: vi.fn(),
      } as unknown as Client)

    const sentUrls = (client: Client) =>
      vi.mocked(client.fetch).mock.calls.map(([url]) => new URL(String(url)))

    it('sends remarketing parameters in data on both remarketing requests', async () => {
      const client = makeClient()
      const event = {
        client,
        payload: {
          currency: 'EUR',
          ecomm_pagetype: 'cart',
          google_business_vertical: 'retail',
          ecomm_prodid: '1KN0BFH2501Z',
          ecomm_totalvalue: '990',
          value: '990',
          gcd: '11r1r1r1r5',
        },
      } as unknown as MCEvent

      await eventHandler('remarketing', event, {
        conversionId: '1057452780',
      } as ComponentSettings)

      const urls = sentUrls(client)
      expect(urls.map(url => url.origin + url.pathname)).toEqual([
        'https://www.google.com/pagead/1p-user-list/1057452780/',
        'https://googleads.g.doubleclick.net/pagead/viewthroughconversion/1057452780/',
      ])
      for (const url of urls) {
        expect(url.searchParams.get('data')).toBe(
          'ecomm_pagetype=cart;google_business_vertical=retail;ecomm_prodid=1KN0BFH2501Z;ecomm_totalvalue=990'
        )
        expect(url.searchParams.get('value')).toBe('990')
        expect(url.searchParams.get('currency')).toBe('EUR')
        expect(url.searchParams.get('gcd')).toBe('11r1r1r1r5')
        expect(url.searchParams.get('url')).toBe(
          'https://www.example.com/klarinet/bes/nieuw'
        )
        expect(url.searchParams.has('ecomm_prodid')).toBe(false)
        expect(url.searchParams.has('google_business_vertical')).toBe(false)
      }
    })

    it('keeps conversion fields as query parameters', async () => {
      const client = makeClient()
      const event = {
        client,
        payload: { conversionId: '123', label: 'AbC-D_efG', value: '1' },
      } as unknown as MCEvent

      await eventHandler('conversion', event, {} as ComponentSettings)

      const urls = sentUrls(client)
      expect(urls[0].origin + urls[0].pathname).toBe(
        'https://www.googleadservices.com/pagead/conversion/123/'
      )
      for (const url of urls) {
        expect(url.searchParams.get('label')).toBe('AbC-D_efG')
        expect(url.searchParams.get('value')).toBe('1')
        expect(url.searchParams.has('data')).toBe(false)
        expect(url.searchParams.has('conversionId')).toBe(false)
      }
    })
  })
})
