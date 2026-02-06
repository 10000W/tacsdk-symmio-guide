import {FixedNumber, formatEther} from "ethers";
import {diamondContract} from "./contracts";
import axios from "axios";
import {BASE_URL, MULTIACCOUNT_ADDRESS, PERPS_CHAIN_ID} from "./config";
import {
  convertPositionStateResponseToPositionState, fetchLockedParams, instantClose,
  instantOpen, OrderType,
  Position, PositionInstantOpenParams,
  PositionStateResponse, PositionType
} from "./position";
import {tradingPairsDict} from "./pair";

export const MIN_POSITION_USD = 10

const potentialPositionNotionalValue = ((margin: number, leverage: number) => (margin || 0) * (leverage || 0))
const potentialPositionFee = (tradingFee: bigint, margin: number, leverage: number) =>
  +formatEther(tradingFee || 0n) * potentialPositionNotionalValue(margin, leverage)
const potentialPositionMaxCost = (tradingFee: bigint, margin: number, leverage: number) =>
  margin + (margin * 0.01) + potentialPositionFee(tradingFee, margin, leverage)
const isPotentialPositionTooSmall = (margin: number, leverage: number) =>
  potentialPositionNotionalValue(margin, leverage) < MIN_POSITION_USD

const fetchPositions = async (subAccountAddress: string) => {
  const res = await diamondContract.getPartyAOpenPositions!(subAccountAddress, 0, 100)
  return res.toArray().map((o: {
    toObject: (arg0: boolean) => never
  }) => o.toObject(true))
}
const fetchPositionState = async (position: Position) => {
  const {data} = await axios.post<{
    position_state: PositionStateResponse[]
  }>(`${BASE_URL}/v1/${PERPS_CHAIN_ID}/${MULTIACCOUNT_ADDRESS}/position_state/0/20`, {
    quote_id: Number(position.id),
  })
  const foundState = data.position_state.find(pos => pos.quote_id === Number(position.id))
  if (!foundState) {
    return
  }
  return convertPositionStateResponseToPositionState(foundState)
  // return (await diamondContract.getQuote!(position.id)).toObject({deep: true})
}

const openPosition = async (accessToken: string, openPrice: string, margin: number, leverage: number, positionType: PositionType) => {
  const lockedParams = await fetchLockedParams(
    leverage,
    tradingPairsDict[439].perpsSymbol,
  )

  const adjustedPrice = FixedNumber.fromString(openPrice).mul(FixedNumber.fromString(positionType === PositionType.LONG ? '1.01' : '0.99'))
  const notionalValue = FixedNumber.fromString(String(margin)).mul(FixedNumber.fromString(lockedParams.leverage))

  const cva = notionalValue
    .mul(FixedNumber.fromString(lockedParams.cva))
    .div(FixedNumber.fromValue(100))
    .div(FixedNumber.fromString(lockedParams.leverage)).toString()
  const lf = notionalValue
    .mul(FixedNumber.fromString(lockedParams.lf))
    .div(FixedNumber.fromValue(100))
    .div(FixedNumber.fromString(lockedParams.leverage)).toString()
  const partyAmm = notionalValue
    .mul(FixedNumber.fromString(lockedParams.partyAmm))
    .div(FixedNumber.fromValue(100))
    .div(FixedNumber.fromString(lockedParams.leverage)).toString()
  let partyBmm = notionalValue
    .mul(FixedNumber.fromString(lockedParams.partyBmm))
    .div(FixedNumber.fromValue(100))
    .div(FixedNumber.fromString(lockedParams.leverage)).toString()
  partyBmm = partyBmm === '0.0' ? '0' : partyBmm
  const params: PositionInstantOpenParams = {
    orderType: OrderType.MARKET,
    symbolId: 439,
    positionType: positionType,
    price: adjustedPrice.toString(),
    quantity: notionalValue.div(adjustedPrice).toString().split('.')[0] || '0',
    cva,
    lf,
    partyAmm,
    partyBmm,
    maxFundingRate: '200',
    deadline: Math.floor(Date.now() / 1000) + 60,
  }

  return await instantOpen(accessToken, params)
}
const closePosition = async (closePrice: string, position: Position, accessToken: string) => {
  const positionType = position.positionType
  if (positionType === undefined) {
    return
  }
  const adjustedPrice = FixedNumber.fromString(closePrice).mul(FixedNumber.fromString(positionType === 0n ? '0.99' : '1.01'))

  return await instantClose(accessToken, position, adjustedPrice.toString())
}
