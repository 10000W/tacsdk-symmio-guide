import { DIAMOND_ADDRESS, MULTIACCOUNT_ADDRESS, TAC_RPC_PROVIDER_URL } from './config'
import { Contract, JsonRpcProvider } from 'ethers'
import { diamondAbi, multiAccountAbi } from './abi'

export const provider = new JsonRpcProvider(TAC_RPC_PROVIDER_URL)
export const multiAccountContract = new Contract(
  MULTIACCOUNT_ADDRESS,
  multiAccountAbi,
  provider,
)
export const diamondContract = new Contract(DIAMOND_ADDRESS, diamondAbi, provider)
