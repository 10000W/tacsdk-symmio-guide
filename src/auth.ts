import {BASE_URL, DOMAIN, MULTIACCOUNT_ADDRESS, PERPS_CHAIN_ID} from "./config";
import {tonConnectUI} from "./index";
import axios from "axios";

export const getSignMessage = (params: {
  domain: string
  tonAddress: string
  tacAddress: string
  partyAAddress: string
  uri: string
  version: number
  chainId: string
  nonce: string
  issuedAt: string
  expirationTime: string
}) => {
  return `${params.domain} wants you to sign in with your TON account:\n\nTON address: ${params.tonAddress}\n\nTAC address: ${params.tacAddress}\n\nPartyA: ${params.partyAAddress}\n\nURI: ${params.uri}\n\nVersion: ${params.version}\n\nChain ID: ${params.chainId}\n\nNonce: ${params.nonce}\n\nIssued At: ${params.issuedAt}\n\nExpiration Time: ${params.expirationTime}`
}

const authenticate = async (userTonAddress: string, smartAccountAddress: string, subAccountAddress: string) => {
  if (!tonConnectUI.account) {
    return
  }
  const {data: {nonce}} = await axios.get(
    `${BASE_URL}/v1/${PERPS_CHAIN_ID}/${MULTIACCOUNT_ADDRESS}/nonce/${subAccountAddress}`,
  )
  const payload = {
    domain: DOMAIN,
    tonAddress: userTonAddress,
    tacAddress: smartAccountAddress,
    partyAAddress: subAccountAddress,
    uri: `${BASE_URL}/v1/${PERPS_CHAIN_ID}/${MULTIACCOUNT_ADDRESS}/tac-login`,
    version: 1,
    chainId: PERPS_CHAIN_ID,
    nonce,
    issuedAt: new Date().toISOString(),
    expirationTime: new Date(Date.now() + 63072e6).toISOString(),
  }
  const message = getSignMessage(payload)

  const signRes = await tonConnectUI.signData({
    type: 'text',
    text: message,
  })

  if (!signRes.signature) {
    throw new Error('Unable to retrieve the signature.')
  }

  const {data} = await axios.post(
    `${BASE_URL}/v1/${PERPS_CHAIN_ID}/${MULTIACCOUNT_ADDRESS}/tac-login`,
    {
      account_address: payload.partyAAddress,
      expiration_time: payload.expirationTime,
      issued_at: payload.issuedAt,
      signature: signRes.signature,
      nonce,
      public_key: tonConnectUI.account.publicKey,
      ton_wallet_address: payload.tonAddress,
      sign_timestamp: signRes.timestamp,
      ton_domain: signRes.domain,
    },
  )

  // save auth token to cookies, for example
  if (data.access_token) {
    return {
      access_token: data.access_token,
      active_address: subAccountAddress,
      expiration_time: payload.expirationTime,
      issued_at: payload.issuedAt,
    }
  } else {
    throw Error(`Access token is not received.`)
  }
}
