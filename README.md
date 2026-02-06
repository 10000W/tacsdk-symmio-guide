# TAC SDK with SYMMIO Integration Guide

## Getting Started

1. Install @tonappchain/sdk (assuming that `ethers` and `@tonconnect/ui` are already installed):

    ```bash
    npm i @tonappchain/sdk
    ```

2. Initialize TAC SDK before using its methods:

    ```ts
    import { Network, TacSdk } from '@tonappchain/sdk';
    
    const tacSdk = await TacSdk.create({ network: Network.MAINNET });
    ```

3. These constants will be used throughout examples below, copy them where you see fit:

    ```ts 
   export const DOMAIN = 'app.example.com' // the domain where the app is hosted, without protocol
   
   export const TAC_RPC_PROVIDER_URL = 'https://rpc.ankr.com/tac'
   export const TAC_PROXY_ADDRESS = '0xaD809718714905344669E2C5150a33b21c35C53E'
   export const MULTIACCOUNT_ADDRESS = '0x78B1b8134A4236e69aE3728691e90B31f02C3001'
   export const COLLATERAL_TOKEN_ADDRESS = '0xAF988C3f7CB2AceAbB15f96b19388a259b6C438f'
   export const HEDGER_PARTY_A_ADDRESS = '0xF25F5aab4e26E75C09aC665C66943AC11b48AE4C'
   export const DIAMOND_ADDRESS = '0xC6a7cc26fd84aE573b705423b7d1831139793025'
   export const PERPS_CHAIN_ID = '239a'
   export const BASE_URL = 'https://www.staging.perps-streaming.com'
   export const USDT_JETTON_ADDRESS = 'EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs'
    ```

## Useful links

- [SYMMIO's frontend builder technical guidance](https://docs.symm.io/frontend-builder-documentation/frontend-builder-technical-guidance)
- [SYMMIO's Perps Hub API](https://docs.symm.io/api-endpoints-and-deployments/solver-addresses-and-endpoints/perps-hub)
- [TAC's docs](https://docs.tac.build/build/sdk/introduction)

## Overview
Working with SYMMIO can be overwhelming – here's the simplified flow with examples:

1. [Creating TAC SDK instance and connecting your TON Wallet via Tonconnect UI](./src/index.ts#L7)
2. [Fetching a smart account address](./src/account.ts#L7), [retrieving a subaccount list](./src/account.ts#L10) and [relevant information](./src/account.ts#L26)
3. [Creating a new subaccount](./src/account.ts#L39) and [delegating access](./src/account.ts#L69)
4. [Authorization](./src/auth.ts#L20)
5. [Getting state of positions](./src/positions.ts#L23), [opening](./src/positions.ts#L43) and [closing](./src/positions.ts#L85) positions
6. [Depositing (and allocating)](./src/funds.ts#L7), [deallocating](./src/funds.ts#L74) and [withdrawing](./src/funds.ts#L42)
