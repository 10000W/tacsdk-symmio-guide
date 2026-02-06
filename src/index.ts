import {Network, SDKParams, TacSdk} from "@tonappchain/sdk";
import {TonConnectUI} from "@tonconnect/ui";

export let tacSdk!: TacSdk // Retrieve it form outside store
export let tonConnectUI!: TonConnectUI // Retrieve it form outside store

export const createTacSdk = async () => {
  const sdkParams: SDKParams = {
    network: Network.MAINNET,
    delay: 0,
  }
  tacSdk = await TacSdk.create(sdkParams)
}
