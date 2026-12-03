declare global {
  var setTimeout: <TArgs extends unknown[]>(callback: (...args: TArgs) => void, ms?: number) => string
  var clearTimeout: (timeoutId: string) => void
  var setInterval: <TArgs extends unknown[]>(callback: (...args: TArgs) => void, ms?: number) => string
  var clearInterval: (intervalId: string) => void

  var require: (moduleName: 'any-listen') => AnyListen_API.API
}

export {}
