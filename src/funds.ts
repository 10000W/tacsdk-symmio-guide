import {AbiCoder} from "ethers";
import {AssetLike, AssetType, EvmProxyMsg, SenderFactory, StageName} from "@tonappchain/sdk";
import {BASE_URL, MULTIACCOUNT_ADDRESS, TAC_PROXY_ADDRESS, USDT_JETTON_ADDRESS} from "./config";
import {tacSdk, tonConnectUI} from "./index";
import axios from "axios";

const deposit = async (subAccountAddress: string, amount: bigint) => {
  const methodName = 'depositAndAllocateForAccount(bytes,bytes)'
  const encodedParameters = new AbiCoder().encode(
    ['address', 'uint256'],
    [subAccountAddress, amount],
  )
  const message: EvmProxyMsg = {
    evmTargetAddress: TAC_PROXY_ADDRESS,
    methodName,
    encodedParameters,
  }
  let assets: AssetLike[];
  assets = [{
    type: AssetType.FT,
    address: USDT_JETTON_ADDRESS,
    rawAmount: amount,
  }];
  const sender = await SenderFactory.getSender({ tonConnect: tonConnectUI })

  return tacSdk.sendCrossChainTransaction(message, sender, assets, {
    waitOperationId: true,
    waitOptions: {
      successCheck(operationId) {
        return !!operationId
      },
      async onSuccess(operationId) {
        await tacSdk.getOperationTracker().getOperationStatus(operationId, {
          successCheck({ stage }) {
            return stage === StageName.EXECUTED_IN_TAC
          },
        })
      },
    },
  })
}
const withdraw = async (subAccountAddress: string, amount: bigint, updateStatusCb?: (status: string) => void) => {
  const methodName = 'withdrawFromAccount(bytes,bytes)'
  const encodedParameters = new AbiCoder().encode(
    ['address', 'uint256'],
    [subAccountAddress, amount],
  )
  const message: EvmProxyMsg = {
    evmTargetAddress: TAC_PROXY_ADDRESS,
    methodName,
    encodedParameters,
  }
  const sender = await SenderFactory.getSender({ tonConnect: tonConnectUI })

  return tacSdk.sendCrossChainTransaction(message, sender, [], {
    waitOperationId: true,
    waitOptions: {
      successCheck(operationId) {
        return !!operationId
      },
      async onSuccess(operationId) {
        await tacSdk.getOperationTracker().getOperationStatus(operationId, {
          successCheck({ stage }) {
            if (updateStatusCb) {
              updateStatusCb(stage)
            }
            return stage === StageName.EXECUTED_IN_TON
          },
        })
      },
    },
  })
}
const deallocate = (subAccountAddress: string, amount: bigint, accessToken: string) => {
  return axios.post(`${BASE_URL}/v1/239a/${MULTIACCOUNT_ADDRESS}/instant_deallocate`, {
    amount: String(amount),
  }, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken || ''}`,
    },
  })
}
