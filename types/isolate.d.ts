declare global {
  var setTimeout: (callback: () => void, ms?: number) => string
  var clearTimeout: (timeoutId: string) => void
  var setInterval: (callback: () => void, ms?: number) => string
  var clearInterval: (intervalId: string) => void

  var onmessage: ((listen: (message: unknown) => void) => void) | undefined
  var postMessage: ((message: unknown) => void) | undefined
}

export {}
