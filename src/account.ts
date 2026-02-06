import {diamondContract, multiAccountContract} from "./contracts";
import {HEDGER_PARTY_A_ADDRESS, TAC_PROXY_ADDRESS} from "./config";
import {tacSdk, tonConnectUI} from "./index";
import {AbiCoder} from "ethers";
import {EvmProxyMsg, SenderFactory, StageName} from "@tonappchain/sdk";

const fetchSmartAccountAddress = (userTonAddress: string) => {
  return tacSdk.getSmartAccountAddressForTvmWallet(userTonAddress, TAC_PROXY_ADDRESS)
}
const fetchSubAccounts = async (smartAccountAddress: string) => {
  if (!multiAccountContract) {
    throw new Error('MultiAccount Contract is not ready.')
  }

  const res = await multiAccountContract.getAccounts!(
    smartAccountAddress,
    0n,
    100n,
  )

  return res.map((o: { name: string, accountAddress: string }) => ({
    name: o.name,
    address: o.accountAddress,
  }))
}
const fetchBalanceInfo = async (subAccountAddress: string) => {
  const [balanceInfoRes, freeBalanceRes] = await Promise.all([
    diamondContract.balanceInfoOfPartyA!(subAccountAddress),
    diamondContract.balanceOf!(subAccountAddress),
  ])
  return {
    balanceInfo: balanceInfoRes.toObject(),
    freeBalance: freeBalanceRes
  }
}
const fetchLastDeallocation = (subAccountAddress: string) => {
  return diamondContract.withdrawCooldownOf!(subAccountAddress)
}
const createNewSubAccount = async (name: string, smartAccountAddress: string) => {
  const methodName = 'addAccount(bytes,bytes)'
  const encodedParameters = new AbiCoder().encode(
    ['string'],
    [name],
  )
  const message: EvmProxyMsg = {
    evmTargetAddress: TAC_PROXY_ADDRESS,
    methodName,
    encodedParameters,
  }
  const sender = await SenderFactory.getSender({tonConnect: tonConnectUI})

  return await tacSdk.sendCrossChainTransaction(message, sender, [], {
    waitOperationId: true,
    waitOptions: {
      successCheck(operationId) {
        return !!operationId
      },
      async onSuccess(operationId) {
        await tacSdk.getOperationTracker().getOperationStatus(operationId, {
          successCheck({stage}) {
            // When an operation is executed in TAC, a new subaccount is created.
            return stage === StageName.EXECUTED_IN_TAC
          },
        })
      },
    },
  })
}
const delegateAccess = async (subAccountAddress: string, updateStatusCb?: (status: string) => void) => {
  // sendQuote: 0x7f2755b2
  // sendQuoteWithAffiliate: 0x40f1310c
  // requestToClosePosition: 0x501e891f
  // requestToCancelQuote: 0xa8ffc7ab
  // requestToCancelCloseRequest: 0xa63b9363
  // allocate: 0x90ca796b
  const state = true
  const selectors = ['0x7f2755b2', '0x40f1310c', '0x501e891f', '0xa8ffc7ab', '0xa63b9363', '0x90ca796b', '0xea002a7b']
  const methodName = 'delegateAccesses(bytes,bytes)'
  const encodedParameters = new AbiCoder().encode(
    ['address', 'address', 'bytes4[]', 'bool'],
    [subAccountAddress, HEDGER_PARTY_A_ADDRESS, selectors, state],
  )
  const message: EvmProxyMsg = {
    evmTargetAddress: TAC_PROXY_ADDRESS,
    methodName,
    encodedParameters,
  }
  const sender = await SenderFactory.getSender({tonConnect: tonConnectUI})

  return tacSdk.sendCrossChainTransaction(message, sender, [], {
    waitOperationId: true,
    waitOptions: {
      successCheck(operationId) {
        return !!operationId
      },
      async onSuccess(operationId) {
        await tacSdk.getOperationTracker().getOperationStatus(operationId, {
          successCheck({stage}) {
            if (updateStatusCb) {
              updateStatusCb(stage)
            }
            return stage === StageName.EXECUTED_IN_TAC
          },
        })
      },
    },
  })
}
const checkAccessDelegation = async (subAccountAddress: string) => {
  return multiAccountContract.delegatedAccesses!(
    subAccountAddress,
    HEDGER_PARTY_A_ADDRESS,
    '0x501e891f', // requestToClosePosition operation check
  )
}
