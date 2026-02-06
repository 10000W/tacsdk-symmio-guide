import { FixedNumber, formatUnits } from 'ethers'
import axios from 'axios'
import { BASE_URL, MULTIACCOUNT_ADDRESS, PERPS_CHAIN_ID } from './config'
import { type TradingPair, tradingPairsDict } from './pair'

export const MIN_POSITION_USD = 10

export enum PositionType {
  LONG,
  SHORT,
}
export const DEFAULT_POSITION_TYPE = PositionType.LONG

export enum OrderType {
  LIMIT,
  MARKET,
}
export const orderLabels = {
  [PositionType.LONG]: 'Long',
  [PositionType.SHORT]: 'Short',
} as const

export enum QuoteStatus {
  PENDING,
  LOCKED,
  CANCEL_PENDING,
  CANCELED,
  OPENED,
  CLOSE_PENDING,
  CANCEL_CLOSE_PENDING,
  CLOSED,
  LIQUIDATED,
  EXPIRED,
}

export interface Position {
  affiliate: string
  avgClosedPrice: bigint
  closedAmount: bigint
  createTimestamp: bigint
  deadline: bigint
  id: bigint
  initialLockedValues: {
    cva: bigint
    lf: bigint
    partyAmm: bigint
    partyBmm: bigint
  }
  initialOpenedPrice: bigint
  lastFundingPaymentTimestamp: bigint
  lockedValues: {
    cva: bigint
    lf: bigint
    partyAmm: bigint
    partyBmm: bigint
  }
  marketPrice: bigint
  maxFundingRate: bigint
  openedPrice: bigint
  orderType: bigint
  parentId: bigint
  partyA: string
  partyB: string
  partyBsWhiteList: string[]
  positionType: bigint
  quantity: bigint
  quantityToClose: bigint
  quoteStatus: bigint
  requestedClosePrice: bigint
  requestedOpenPrice: bigint
  statusModifyTimestamp: bigint
  symbolId: bigint
  tradingFee: bigint
}
export interface PositionStateResponse {
  action_status: string
  avg_price_close: number
  avg_price_open: number
  counterparty_address: string
  create_time: number
  error_code: string
  failure_type: string
  filled_amount_close: number
  filled_amount_open: number
  id: string
  last_seen_action: string
  modify_time: number
  order_type: number
  quote_id: number
  state_type: string
  temp_quote_id: number
}
export interface PositionState {
  actionStatus: string
  avgPriceClose: number
  avgPriceOpen: number
  counterpartyAddress: string
  createTime: number
  errorCode: string
  failureType: string
  filledAmountClose: number
  filledAmountOpen: number
  id: string
  lastSeenAction: string
  modifyTime: number
  orderType: number
  quoteId: number
  stateType: string
  tempQuoteId: number
}

export type PositionInstantOpenParams = {
  orderType: OrderType
  positionType: PositionType
  symbolId: TradingPair['value']
  price: string
  quantity: string
  cva: string
  lf: string
  partyAmm: string
  partyBmm: string
  maxFundingRate: string
  deadline: number
}

export const convertPositionStateResponseToPositionState = (response: PositionStateResponse): PositionState => {
  return {
    actionStatus: response.action_status,
    avgPriceClose: response.avg_price_close,
    avgPriceOpen: response.avg_price_open,
    counterpartyAddress: response.counterparty_address,
    createTime: response.create_time,
    errorCode: response.error_code,
    failureType: response.failure_type,
    filledAmountClose: response.filled_amount_close,
    filledAmountOpen: response.filled_amount_open,
    id: response.id,
    lastSeenAction: response.last_seen_action,
    modifyTime: response.modify_time,
    orderType: response.order_type,
    quoteId: response.quote_id,
    stateType: response.state_type,
    tempQuoteId: response.temp_quote_id,
  }
}
const calcMargin = (values: Position['lockedValues'] | Position['initialLockedValues']) => {
  const { partyAmm, cva, lf } = values
  return FixedNumber.fromValue(partyAmm, 18)
    .add(FixedNumber.fromValue(cva, 18))
    .add(FixedNumber.fromValue(lf, 18))
}

export const calcUPnL = (position: Position, markPriceNumber: string) => {
  const quantity = FixedNumber.fromValue(position.quantity, 18)
  const openedPrice = FixedNumber.fromValue(position.initialOpenedPrice, 18)
  const price = FixedNumber.fromString(markPriceNumber)
  const sign = FixedNumber.fromValue(Number(position.positionType) === PositionType.SHORT ? -1n : 1n)
  return price.sub(openedPrice).mul(quantity).mul(sign)
  // (+markPriceNumber - P0) * Q * sign
}
export const calcInitialLeverage = (position: Position) => {
  const quantity = FixedNumber.fromValue(position.quantity, 18)
  const openedPrice = FixedNumber.fromValue(position.initialOpenedPrice, 18)
  const margin = calcMargin(position.initialLockedValues)
  if (margin.lte(FixedNumber.fromString('0'))) return Infinity
  return (openedPrice.mul(quantity)).div(margin)
}
export const calcUPnLPercentROE = (position: Position, markPriceNumber: string, uPnLDefault?: FixedNumber) => {
  const quantity = FixedNumber.fromValue(position.quantity, 18)
  const openedPrice = FixedNumber.fromValue(position.initialOpenedPrice, 18)
  const price = FixedNumber.fromString(markPriceNumber)
  const sign = FixedNumber.fromValue(Number(position.positionType) === PositionType.SHORT ? -1n : 1n)
  const uPnL = uPnLDefault ?? (price.sub(openedPrice)).mul(quantity).mul(sign)

  const margin = calcMargin(Number(position.quoteStatus) === QuoteStatus.OPENED ? position.lockedValues : position.initialLockedValues)
  const divider = FixedNumber.fromString('0.000000000001', 18).lte(margin) ? margin : FixedNumber.fromString('0.000000000001', 18)
  return uPnL.div(divider)
}

export const fetchLockedParams = async (leverage: number, perpsSymbol: TradingPair['perpsSymbol']) => {
  const { data } = await axios.get<{
    cva: string
    leverage: string
    lf: string
    message: string
    partyAmm: string
    partyBmm: string
  }>(`${BASE_URL}/v1/${PERPS_CHAIN_ID}/${MULTIACCOUNT_ADDRESS}/get_locked_params/${perpsSymbol}`, {
    params: {
      leverage,
    },
  })

  return data
}
export const instantOpen = (accessToken: string, params: PositionInstantOpenParams) => {
  return axios.post(`${BASE_URL}/v1/${PERPS_CHAIN_ID}/${MULTIACCOUNT_ADDRESS}/instant_open`, params, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken || ''}`,
    },
  })
}
export const instantClose = (accessToken: string, position: Position, closePrice: string) => {
  return axios.post(`${BASE_URL}/v1/${PERPS_CHAIN_ID}/${MULTIACCOUNT_ADDRESS}/instant_close`, {
    quote_id: Number(position.id),
    quantity_to_close: formatUnits(position.quantity || 0n, 18).split('.')[0],
    close_price: closePrice,
  }, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`,
    },
  })
}
