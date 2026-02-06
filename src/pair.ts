export interface TradingPair {
  mainSymbol: string
  label: string
  value: number
  perpsSymbol: string
  binanceStreamSymbol: string
}
export type TradingSymbol = {
  symbolId: string
  name: string
  isValid: boolean
  minAcceptableQuoteValue: string
  minAcceptablePortionLF: string
  tradingFee: string
  maxLeverage: string
  fundingRateEpochDuration: string
  fundingRateWindowTime: string
}
export const tradingPairsDict: Record<number, TradingPair> = {
  439: {
    mainSymbol: 'TAC',
    binanceStreamSymbol: 'tacusdt',
    perpsSymbol: 'TACUSDT',
    label: 'TAC/USDT',
    value: 439,
  },
} as const
export const tradingPairs: TradingPair[] = Object.values(tradingPairsDict)

export const DEFAULT_TRADING_PAIR = 439
export const DEFAULT_BINANCE_STREAM_SYMBOL = 'tacusdt'
