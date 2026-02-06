export const multiAccountAbi = [
  {
    inputs: [],
    stateMutability: 'nonpayable',
    type: 'constructor',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'address',
      name: 'user',
      type: 'address',
    }, {
      indexed: false,
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { indexed: false, internalType: 'string', name: 'name', type: 'string' }],
    name: 'AddAccount',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'address',
      name: 'user',
      type: 'address',
    }, {
      indexed: false,
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' }],
    name: 'AllocateForAccount',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'address',
      name: 'user',
      type: 'address',
    }, {
      indexed: false,
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, {
      indexed: false,
      internalType: 'bytes',
      name: '_callData',
      type: 'bytes',
    }, {
      indexed: false,
      internalType: 'bool',
      name: '_success',
      type: 'bool',
    }, { indexed: false, internalType: 'bytes', name: '_resultData', type: 'bytes' }],
    name: 'Call',
    type: 'event',
  }, {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, {
      indexed: false,
      internalType: 'address',
      name: 'target',
      type: 'address',
    }, {
      indexed: false,
      internalType: 'bytes4',
      name: 'selector',
      type: 'bytes4',
    }, { indexed: false, internalType: 'bool', name: 'state', type: 'bool' }],
    name: 'DelegateAccess',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, {
      indexed: false,
      internalType: 'address',
      name: 'target',
      type: 'address',
    }, {
      indexed: false,
      internalType: 'bytes4[]',
      name: 'selector',
      type: 'bytes4[]',
    }, { indexed: false, internalType: 'bool', name: 'state', type: 'bool' }],
    name: 'DelegateAccesses',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'address',
      name: 'sender',
      type: 'address',
    }, { indexed: false, internalType: 'address', name: 'contractAddress', type: 'address' }],
    name: 'DeployContract',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'address',
      name: 'user',
      type: 'address',
    }, {
      indexed: false,
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' }],
    name: 'DepositForAccount',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'address',
      name: 'user',
      type: 'address',
    }, {
      indexed: false,
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { indexed: false, internalType: 'string', name: 'newName', type: 'string' }],
    name: 'EditAccountName',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'uint8', name: 'version', type: 'uint8' }],
    name: 'Initialized',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'address', name: 'account', type: 'address' }],
    name: 'Paused',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, {
      indexed: false,
      internalType: 'address',
      name: 'target',
      type: 'address',
    }, { indexed: false, internalType: 'bytes4[]', name: 'selector', type: 'bytes4[]' }],
    name: 'ProposeToRevokeAccesses',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: true,
      internalType: 'bytes32',
      name: 'role',
      type: 'bytes32',
    }, {
      indexed: true,
      internalType: 'bytes32',
      name: 'previousAdminRole',
      type: 'bytes32',
    }, { indexed: true, internalType: 'bytes32', name: 'newAdminRole', type: 'bytes32' }],
    name: 'RoleAdminChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: true,
      internalType: 'bytes32',
      name: 'role',
      type: 'bytes32',
    }, {
      indexed: true,
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { indexed: true, internalType: 'address', name: 'sender', type: 'address' }],
    name: 'RoleGranted',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: true,
      internalType: 'bytes32',
      name: 'role',
      type: 'bytes32',
    }, {
      indexed: true,
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { indexed: true, internalType: 'address', name: 'sender', type: 'address' }],
    name: 'RoleRevoked',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'bytes',
      name: 'oldAddress',
      type: 'bytes',
    }, { indexed: false, internalType: 'bytes', name: 'newAddress', type: 'bytes' }],
    name: 'SetAccountImplementation',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'address',
      name: 'oldAddress',
      type: 'address',
    }, { indexed: false, internalType: 'address', name: 'newAddress', type: 'address' }],
    name: 'SetAccountsAdmin',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'address',
      name: 'user',
      type: 'address',
    }, { indexed: false, internalType: 'address', name: 'referrer', type: 'address' }],
    name: 'SetReferral',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'uint256',
      name: 'oldCooldown',
      type: 'uint256',
    }, { indexed: false, internalType: 'uint256', name: 'newCooldown', type: 'uint256' }],
    name: 'SetRevokeCooldown',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'address',
      name: 'oldAddress',
      type: 'address',
    }, { indexed: false, internalType: 'address', name: 'newAddress', type: 'address' }],
    name: 'SetSymmioAddress',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{ indexed: false, internalType: 'address', name: 'account', type: 'address' }],
    name: 'Unpaused',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [{
      indexed: false,
      internalType: 'address',
      name: 'user',
      type: 'address',
    }, {
      indexed: false,
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' }],
    name: 'WithdrawFromAccount',
    type: 'event',
  },
  {
    inputs: [],
    name: 'DEFAULT_ADMIN_ROLE',
    outputs: [{ internalType: 'bytes32', name: '', type: 'bytes32' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'PAUSER_ROLE',
    outputs: [{ internalType: 'bytes32', name: '', type: 'bytes32' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [],
    name: 'SETTER_ROLE',
    outputs: [{ internalType: 'bytes32', name: '', type: 'bytes32' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [],
    name: 'UNPAUSER_ROLE',
    outputs: [{ internalType: 'bytes32', name: '', type: 'bytes32' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { internalType: 'bytes[]', name: '_callDatas', type: 'bytes[]' }],
    name: '_call',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [],
    name: 'accountImplementation',
    outputs: [{ internalType: 'bytes', name: '', type: 'bytes' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'address',
      name: '',
      type: 'address',
    }, { internalType: 'uint256', name: '', type: 'uint256' }],
    name: 'accounts',
    outputs: [{
      internalType: 'address',
      name: 'accountAddress',
      type: 'address',
    }, { internalType: 'string', name: 'name', type: 'string' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [],
    name: 'accountsAdmin',
    outputs: [{ internalType: 'address', name: '', type: 'address' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [{ internalType: 'string', name: 'name', type: 'string' }],
    name: 'addAccount',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'string',
      name: 'name',
      type: 'string',
    }, { internalType: 'address', name: 'referrer', type: 'address' }],
    name: 'addAccountWithReferral',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'string',
      name: 'name',
      type: 'string',
    }, { internalType: 'address', name: 'referrer', type: 'address' }, {
      internalType: 'uint256',
      name: 'amount',
      type: 'uint256',
    }],
    name: 'addAccountWithReferralAndDepositAndAllocate',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { internalType: 'address', name: 'target', type: 'address' }, {
      internalType: 'bytes4',
      name: 'selector',
      type: 'bytes4',
    }, { internalType: 'bool', name: 'state', type: 'bool' }],
    name: 'delegateAccess',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { internalType: 'address', name: 'target', type: 'address' }, {
      internalType: 'bytes4[]',
      name: 'selector',
      type: 'bytes4[]',
    }, { internalType: 'bool', name: 'state', type: 'bool' }],
    name: 'delegateAccesses',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [
      {
        internalType: 'address',
        name: '',
        type: 'address',
      },
      {
        internalType: 'address',
        name: '',
        type: 'address',
      },
      {
        internalType: 'bytes4',
        name: '',
        type: 'bytes4',
      },
    ],
    name: 'delegatedAccesses',
    outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { internalType: 'uint256', name: 'amount', type: 'uint256' }],
    name: 'depositAndAllocateForAccount',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { internalType: 'uint256', name: 'amount', type: 'uint256' }],
    name: 'depositForAccount',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'address',
      name: 'accountAddress',
      type: 'address',
    }, { internalType: 'string', name: 'name', type: 'string' }],
    name: 'editAccountName',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'address',
      name: 'user',
      type: 'address',
    }, { internalType: 'uint256', name: 'start', type: 'uint256' }, {
      internalType: 'uint256',
      name: 'size',
      type: 'uint256',
    }],
    name: 'getAccounts',
    outputs: [{
      components: [{
        internalType: 'address',
        name: 'accountAddress',
        type: 'address',
      }, { internalType: 'string', name: 'name', type: 'string' }],
      internalType: 'struct IMultiAccount.Account[]',
      name: '',
      type: 'tuple[]',
    }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [{ internalType: 'address', name: 'user', type: 'address' }],
    name: 'getAccountsLength',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [{ internalType: 'bytes32', name: 'role', type: 'bytes32' }],
    name: 'getRoleAdmin',
    outputs: [{ internalType: 'bytes32', name: '', type: 'bytes32' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'bytes32',
      name: 'role',
      type: 'bytes32',
    }, { internalType: 'address', name: 'account', type: 'address' }],
    name: 'grantRole',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'bytes32',
      name: 'role',
      type: 'bytes32',
    }, { internalType: 'address', name: 'account', type: 'address' }],
    name: 'hasRole',
    outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [{ internalType: 'address', name: '', type: 'address' }],
    name: 'indexOfAccount',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'address',
      name: 'admin',
      type: 'address',
    }, {
      internalType: 'address',
      name: 'symmioAddress_',
      type: 'address',
    }, { internalType: 'bytes', name: 'accountImplementation_', type: 'bytes' }],
    name: 'initialize',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{ internalType: 'address', name: 'referrer', type: 'address' }],
    name: 'linkReferral',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{ internalType: 'address', name: '', type: 'address' }],
    name: 'owners',
    outputs: [{ internalType: 'address', name: '', type: 'address' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [],
    name: 'pause',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [],
    name: 'paused',
    outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { internalType: 'address', name: 'target', type: 'address' }, {
      internalType: 'bytes4[]',
      name: 'selector',
      type: 'bytes4[]',
    }],
    name: 'proposeToRevokeAccesses',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{ internalType: 'address', name: '', type: 'address' }],
    name: 'referrals',
    outputs: [{ internalType: 'address', name: '', type: 'address' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'bytes32',
      name: 'role',
      type: 'bytes32',
    }, { internalType: 'address', name: 'account', type: 'address' }],
    name: 'renounceRole',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { internalType: 'address', name: 'target', type: 'address' }, {
      internalType: 'bytes4[]',
      name: 'selector',
      type: 'bytes4[]',
    }], name: 'revokeAccesses', outputs: [], stateMutability: 'nonpayable', type: 'function',
  }, {
    inputs: [],
    name: 'revokeCooldown',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'address',
      name: '',
      type: 'address',
    }, { internalType: 'address', name: '', type: 'address' }, {
      internalType: 'bytes4',
      name: '',
      type: 'bytes4',
    }],
    name: 'revokeProposalTimestamp',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [{
      internalType: 'bytes32',
      name: 'role',
      type: 'bytes32',
    }, { internalType: 'address', name: 'account', type: 'address' }],
    name: 'revokeRole',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [],
    name: 'saltCounter',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [{ internalType: 'bytes', name: 'accountImplementation_', type: 'bytes' }],
    name: 'setAccountImplementation',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{ internalType: 'address', name: 'admin', type: 'address' }],
    name: 'setAccountsAdmin',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{
      components: [{
        internalType: 'address',
        name: 'user',
        type: 'address',
      }, { internalType: 'address', name: 'referrer', type: 'address' }],
      internalType: 'struct IMultiAccount.Referral[]',
      name: '_referrals',
      type: 'tuple[]',
    }], name: 'setReferrals', outputs: [], stateMutability: 'nonpayable', type: 'function',
  }, {
    inputs: [{ internalType: 'uint256', name: 'cooldown', type: 'uint256' }],
    name: 'setRevokeCooldown',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{ internalType: 'address', name: 'addr', type: 'address' }],
    name: 'setSymmioAddress',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  }, {
    inputs: [{ internalType: 'bytes4', name: 'interfaceId', type: 'bytes4' }],
    name: 'supportsInterface',
    outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [],
    name: 'symmioAddress',
    outputs: [{ internalType: 'address', name: '', type: 'address' }],
    stateMutability: 'view',
    type: 'function',
  }, {
    inputs: [],
    name: 'unpause',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{
      internalType: 'address',
      name: 'account',
      type: 'address',
    }, { internalType: 'uint256', name: 'amount', type: 'uint256' }],
    name: 'withdrawFromAccount',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
] as const
export const diamondAbi = [
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'allocatedBalanceOfPartyA',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyB',
        type: 'address',
      },
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'allocatedBalanceOfPartyB',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
      {
        internalType: 'address[]',
        name: 'partyBs',
        type: 'address[]',
      },
    ],
    name: 'allocatedBalanceOfPartyBs',
    outputs: [
      {
        internalType: 'uint256[]',
        name: '',
        type: 'uint256[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'balanceInfoOfPartyA',
    outputs: [
      {
        internalType: 'uint256',
        name: 'allocatedBalances',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'lockedCVA',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'lockedLF',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'lockedPartyAmm',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'lockedPartyBmm',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'pendingLockedCVA',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'pendingLockedLF',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'pendingLockedPartyAmm',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'pendingLockedPartyBmm',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyB',
        type: 'address',
      },
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'balanceInfoOfPartyB',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
    ],
    name: 'balanceOf',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyB',
        type: 'address',
      },
    ],
    name: 'balanceOfReserveVault',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'coolDownsOfMA',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'deallocateCooldown',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'forceCloseCooldowns',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint256',
        name: 'symbolId',
        type: 'uint256',
      },
    ],
    name: 'forceCloseGapRatio',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'forceCloseMinSigPeriod',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'forceClosePricePenalty',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyB',
        type: 'address',
      },
      {
        internalType: 'uint256',
        name: 'start',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'size',
        type: 'uint256',
      },
    ],
    name: 'getActivePositionsFilteredByPartyB',
    outputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'id',
            type: 'uint256',
          },
          {
            internalType: 'address[]',
            name: 'partyBsWhiteList',
            type: 'address[]',
          },
          {
            internalType: 'uint256',
            name: 'symbolId',
            type: 'uint256',
          },
          {
            internalType: 'enum PositionType',
            name: 'positionType',
            type: 'uint8',
          },
          {
            internalType: 'enum OrderType',
            name: 'orderType',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'openedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'initialOpenedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedOpenPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'marketPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantity',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'closedAmount',
            type: 'uint256',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'initialLockedValues',
            type: 'tuple',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'lockedValues',
            type: 'tuple',
          },
          {
            internalType: 'uint256',
            name: 'maxFundingRate',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'partyA',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'partyB',
            type: 'address',
          },
          {
            internalType: 'enum QuoteStatus',
            name: 'quoteStatus',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'avgClosedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedClosePrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantityToClose',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'parentId',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'createTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'statusModifyTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'lastFundingPaymentTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'deadline',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'tradingFee',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'affiliate',
            type: 'address',
          },
        ],
        internalType: 'struct Quote[]',
        name: '',
        type: 'tuple[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getBalanceLimitPerUser',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint256',
        name: 'transactionId',
        type: 'uint256',
      },
    ],
    name: 'getBridgeTransaction',
    outputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'id',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'amount',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'user',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'bridge',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: 'timestamp',
            type: 'uint256',
          },
          {
            internalType: 'enum BridgeTransactionStatus',
            name: 'status',
            type: 'uint8',
          },
        ],
        internalType: 'struct BridgeTransaction',
        name: '',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'bridge',
        type: 'address',
      },
      {
        internalType: 'uint256',
        name: 'start',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'size',
        type: 'uint256',
      },
    ],
    name: 'getBridgeTransactions',
    outputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'id',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'amount',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'user',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'bridge',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: 'timestamp',
            type: 'uint256',
          },
          {
            internalType: 'enum BridgeTransactionStatus',
            name: 'status',
            type: 'uint8',
          },
        ],
        internalType: 'struct BridgeTransaction[]',
        name: '',
        type: 'tuple[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getCollateral',
    outputs: [
      {
        internalType: 'address',
        name: '',
        type: 'address',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getDeallocateDebounceTime',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getDefaultFeeCollector',
    outputs: [
      {
        internalType: 'address',
        name: '',
        type: 'address',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'affiliate',
        type: 'address',
      },
    ],
    name: 'getFeeCollector',
    outputs: [
      {
        internalType: 'address',
        name: '',
        type: 'address',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getInvalidBridgedAmountsPool',
    outputs: [
      {
        internalType: 'address',
        name: '',
        type: 'address',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'getLiquidatedStateOfPartyA',
    outputs: [
      {
        components: [
          {
            internalType: 'bytes',
            name: 'liquidationId',
            type: 'bytes',
          },
          {
            internalType: 'enum LiquidationType',
            name: 'liquidationType',
            type: 'uint8',
          },
          {
            internalType: 'int256',
            name: 'upnl',
            type: 'int256',
          },
          {
            internalType: 'int256',
            name: 'totalUnrealizedLoss',
            type: 'int256',
          },
          {
            internalType: 'uint256',
            name: 'deficit',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'liquidationFee',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'timestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'involvedPartyBCounts',
            type: 'uint256',
          },
          {
            internalType: 'int256',
            name: 'partyAAccumulatedUpnl',
            type: 'int256',
          },
          {
            internalType: 'bool',
            name: 'disputed',
            type: 'bool',
          },
          {
            internalType: 'uint256',
            name: 'liquidationTimestamp',
            type: 'uint256',
          },
        ],
        internalType: 'struct LiquidationDetail',
        name: '',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getMuonConfig',
    outputs: [
      {
        internalType: 'uint256',
        name: 'upnlValidTime',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'priceValidTime',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getMuonIds',
    outputs: [
      {
        internalType: 'uint256',
        name: 'muonAppId',
        type: 'uint256',
      },
      {
        components: [
          {
            internalType: 'uint256',
            name: 'x',
            type: 'uint256',
          },
          {
            internalType: 'uint8',
            name: 'parity',
            type: 'uint8',
          },
        ],
        internalType: 'struct PublicKey',
        name: 'muonPublicKey',
        type: 'tuple',
      },
      {
        internalType: 'address',
        name: 'validGateway',
        type: 'address',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getNextBridgeTransactionId',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getNextQuoteId',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyB',
        type: 'address',
      },
      {
        internalType: 'uint256',
        name: 'start',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'size',
        type: 'uint256',
      },
    ],
    name: 'getOpenPositionsFilteredByPartyB',
    outputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'id',
            type: 'uint256',
          },
          {
            internalType: 'address[]',
            name: 'partyBsWhiteList',
            type: 'address[]',
          },
          {
            internalType: 'uint256',
            name: 'symbolId',
            type: 'uint256',
          },
          {
            internalType: 'enum PositionType',
            name: 'positionType',
            type: 'uint8',
          },
          {
            internalType: 'enum OrderType',
            name: 'orderType',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'openedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'initialOpenedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedOpenPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'marketPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantity',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'closedAmount',
            type: 'uint256',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'initialLockedValues',
            type: 'tuple',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'lockedValues',
            type: 'tuple',
          },
          {
            internalType: 'uint256',
            name: 'maxFundingRate',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'partyA',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'partyB',
            type: 'address',
          },
          {
            internalType: 'enum QuoteStatus',
            name: 'quoteStatus',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'avgClosedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedClosePrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantityToClose',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'parentId',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'createTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'statusModifyTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'lastFundingPaymentTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'deadline',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'tradingFee',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'affiliate',
            type: 'address',
          },
        ],
        internalType: 'struct Quote[]',
        name: '',
        type: 'tuple[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
      {
        internalType: 'uint256',
        name: 'start',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'size',
        type: 'uint256',
      },
    ],
    name: 'getPartyAOpenPositions',
    outputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'id',
            type: 'uint256',
          },
          {
            internalType: 'address[]',
            name: 'partyBsWhiteList',
            type: 'address[]',
          },
          {
            internalType: 'uint256',
            name: 'symbolId',
            type: 'uint256',
          },
          {
            internalType: 'enum PositionType',
            name: 'positionType',
            type: 'uint8',
          },
          {
            internalType: 'enum OrderType',
            name: 'orderType',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'openedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'initialOpenedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedOpenPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'marketPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantity',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'closedAmount',
            type: 'uint256',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'initialLockedValues',
            type: 'tuple',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'lockedValues',
            type: 'tuple',
          },
          {
            internalType: 'uint256',
            name: 'maxFundingRate',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'partyA',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'partyB',
            type: 'address',
          },
          {
            internalType: 'enum QuoteStatus',
            name: 'quoteStatus',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'avgClosedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedClosePrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantityToClose',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'parentId',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'createTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'statusModifyTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'lastFundingPaymentTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'deadline',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'tradingFee',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'affiliate',
            type: 'address',
          },
        ],
        internalType: 'struct Quote[]',
        name: '',
        type: 'tuple[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'getPartyAPendingQuotes',
    outputs: [
      {
        internalType: 'uint256[]',
        name: '',
        type: 'uint256[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyB',
        type: 'address',
      },
    ],
    name: 'getPartyBEmergencyStatus',
    outputs: [
      {
        internalType: 'bool',
        name: 'isEmergency',
        type: 'bool',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyB',
        type: 'address',
      },
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
      {
        internalType: 'uint256',
        name: 'start',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'size',
        type: 'uint256',
      },
    ],
    name: 'getPartyBOpenPositions',
    outputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'id',
            type: 'uint256',
          },
          {
            internalType: 'address[]',
            name: 'partyBsWhiteList',
            type: 'address[]',
          },
          {
            internalType: 'uint256',
            name: 'symbolId',
            type: 'uint256',
          },
          {
            internalType: 'enum PositionType',
            name: 'positionType',
            type: 'uint8',
          },
          {
            internalType: 'enum OrderType',
            name: 'orderType',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'openedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'initialOpenedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedOpenPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'marketPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantity',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'closedAmount',
            type: 'uint256',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'initialLockedValues',
            type: 'tuple',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'lockedValues',
            type: 'tuple',
          },
          {
            internalType: 'uint256',
            name: 'maxFundingRate',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'partyA',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'partyB',
            type: 'address',
          },
          {
            internalType: 'enum QuoteStatus',
            name: 'quoteStatus',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'avgClosedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedClosePrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantityToClose',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'parentId',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'createTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'statusModifyTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'lastFundingPaymentTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'deadline',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'tradingFee',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'affiliate',
            type: 'address',
          },
        ],
        internalType: 'struct Quote[]',
        name: '',
        type: 'tuple[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyB',
        type: 'address',
      },
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'getPartyBPendingQuotes',
    outputs: [
      {
        internalType: 'uint256[]',
        name: '',
        type: 'uint256[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyB',
        type: 'address',
      },
      {
        internalType: 'uint256',
        name: 'start',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'size',
        type: 'uint256',
      },
    ],
    name: 'getPositionsFilteredByPartyB',
    outputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'id',
            type: 'uint256',
          },
          {
            internalType: 'address[]',
            name: 'partyBsWhiteList',
            type: 'address[]',
          },
          {
            internalType: 'uint256',
            name: 'symbolId',
            type: 'uint256',
          },
          {
            internalType: 'enum PositionType',
            name: 'positionType',
            type: 'uint8',
          },
          {
            internalType: 'enum OrderType',
            name: 'orderType',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'openedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'initialOpenedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedOpenPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'marketPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantity',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'closedAmount',
            type: 'uint256',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'initialLockedValues',
            type: 'tuple',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'lockedValues',
            type: 'tuple',
          },
          {
            internalType: 'uint256',
            name: 'maxFundingRate',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'partyA',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'partyB',
            type: 'address',
          },
          {
            internalType: 'enum QuoteStatus',
            name: 'quoteStatus',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'avgClosedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedClosePrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantityToClose',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'parentId',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'createTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'statusModifyTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'lastFundingPaymentTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'deadline',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'tradingFee',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'affiliate',
            type: 'address',
          },
        ],
        internalType: 'struct Quote[]',
        name: '',
        type: 'tuple[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint256',
        name: 'quoteId',
        type: 'uint256',
      },
    ],
    name: 'getQuote',
    outputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'id',
            type: 'uint256',
          },
          {
            internalType: 'address[]',
            name: 'partyBsWhiteList',
            type: 'address[]',
          },
          {
            internalType: 'uint256',
            name: 'symbolId',
            type: 'uint256',
          },
          {
            internalType: 'enum PositionType',
            name: 'positionType',
            type: 'uint8',
          },
          {
            internalType: 'enum OrderType',
            name: 'orderType',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'openedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'initialOpenedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedOpenPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'marketPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantity',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'closedAmount',
            type: 'uint256',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'initialLockedValues',
            type: 'tuple',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'lockedValues',
            type: 'tuple',
          },
          {
            internalType: 'uint256',
            name: 'maxFundingRate',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'partyA',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'partyB',
            type: 'address',
          },
          {
            internalType: 'enum QuoteStatus',
            name: 'quoteStatus',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'avgClosedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedClosePrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantityToClose',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'parentId',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'createTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'statusModifyTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'lastFundingPaymentTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'deadline',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'tradingFee',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'affiliate',
            type: 'address',
          },
        ],
        internalType: 'struct Quote',
        name: '',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint256',
        name: 'quoteId',
        type: 'uint256',
      },
    ],
    name: 'getQuoteCloseId',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
      {
        internalType: 'uint256',
        name: 'start',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'size',
        type: 'uint256',
      },
    ],
    name: 'getQuotes',
    outputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'id',
            type: 'uint256',
          },
          {
            internalType: 'address[]',
            name: 'partyBsWhiteList',
            type: 'address[]',
          },
          {
            internalType: 'uint256',
            name: 'symbolId',
            type: 'uint256',
          },
          {
            internalType: 'enum PositionType',
            name: 'positionType',
            type: 'uint8',
          },
          {
            internalType: 'enum OrderType',
            name: 'orderType',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'openedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'initialOpenedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedOpenPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'marketPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantity',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'closedAmount',
            type: 'uint256',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'initialLockedValues',
            type: 'tuple',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'lockedValues',
            type: 'tuple',
          },
          {
            internalType: 'uint256',
            name: 'maxFundingRate',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'partyA',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'partyB',
            type: 'address',
          },
          {
            internalType: 'enum QuoteStatus',
            name: 'quoteStatus',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'avgClosedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedClosePrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantityToClose',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'parentId',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'createTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'statusModifyTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'lastFundingPaymentTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'deadline',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'tradingFee',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'affiliate',
            type: 'address',
          },
        ],
        internalType: 'struct Quote[]',
        name: '',
        type: 'tuple[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint256',
        name: 'quoteId',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'size',
        type: 'uint256',
      },
    ],
    name: 'getQuotesByParent',
    outputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'id',
            type: 'uint256',
          },
          {
            internalType: 'address[]',
            name: 'partyBsWhiteList',
            type: 'address[]',
          },
          {
            internalType: 'uint256',
            name: 'symbolId',
            type: 'uint256',
          },
          {
            internalType: 'enum PositionType',
            name: 'positionType',
            type: 'uint8',
          },
          {
            internalType: 'enum OrderType',
            name: 'orderType',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'openedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'initialOpenedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedOpenPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'marketPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantity',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'closedAmount',
            type: 'uint256',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'initialLockedValues',
            type: 'tuple',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'lockedValues',
            type: 'tuple',
          },
          {
            internalType: 'uint256',
            name: 'maxFundingRate',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'partyA',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'partyB',
            type: 'address',
          },
          {
            internalType: 'enum QuoteStatus',
            name: 'quoteStatus',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'avgClosedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedClosePrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantityToClose',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'parentId',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'createTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'statusModifyTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'lastFundingPaymentTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'deadline',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'tradingFee',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'affiliate',
            type: 'address',
          },
        ],
        internalType: 'struct Quote[]',
        name: '',
        type: 'tuple[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'size',
            type: 'uint256',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'offset',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'bitmap',
                type: 'uint256',
              },
            ],
            internalType: 'struct IViewFacet.BitmapElement[]',
            name: 'elements',
            type: 'tuple[]',
          },
        ],
        internalType: 'struct IViewFacet.Bitmap',
        name: 'bitmap',
        type: 'tuple',
      },
      {
        internalType: 'uint256',
        name: 'gasNeededForReturn',
        type: 'uint256',
      },
    ],
    name: 'getQuotesWithBitmap',
    outputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'id',
            type: 'uint256',
          },
          {
            internalType: 'address[]',
            name: 'partyBsWhiteList',
            type: 'address[]',
          },
          {
            internalType: 'uint256',
            name: 'symbolId',
            type: 'uint256',
          },
          {
            internalType: 'enum PositionType',
            name: 'positionType',
            type: 'uint8',
          },
          {
            internalType: 'enum OrderType',
            name: 'orderType',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'openedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'initialOpenedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedOpenPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'marketPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantity',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'closedAmount',
            type: 'uint256',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'initialLockedValues',
            type: 'tuple',
          },
          {
            components: [
              {
                internalType: 'uint256',
                name: 'cva',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'lf',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyAmm',
                type: 'uint256',
              },
              {
                internalType: 'uint256',
                name: 'partyBmm',
                type: 'uint256',
              },
            ],
            internalType: 'struct LockedValues',
            name: 'lockedValues',
            type: 'tuple',
          },
          {
            internalType: 'uint256',
            name: 'maxFundingRate',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'partyA',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'partyB',
            type: 'address',
          },
          {
            internalType: 'enum QuoteStatus',
            name: 'quoteStatus',
            type: 'uint8',
          },
          {
            internalType: 'uint256',
            name: 'avgClosedPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'requestedClosePrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'quantityToClose',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'parentId',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'createTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'statusModifyTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'lastFundingPaymentTimestamp',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'deadline',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'tradingFee',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'affiliate',
            type: 'address',
          },
        ],
        internalType: 'struct Quote[]',
        name: 'quotes',
        type: 'tuple[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'string',
        name: 'str',
        type: 'string',
      },
    ],
    name: 'getRoleHash',
    outputs: [
      {
        internalType: 'bytes32',
        name: '',
        type: 'bytes32',
      },
    ],
    stateMutability: 'pure',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
      {
        internalType: 'address[]',
        name: 'partyBs',
        type: 'address[]',
      },
    ],
    name: 'getSettlementStates',
    outputs: [
      {
        components: [
          {
            internalType: 'int256',
            name: 'actualAmount',
            type: 'int256',
          },
          {
            internalType: 'int256',
            name: 'expectedAmount',
            type: 'int256',
          },
          {
            internalType: 'uint256',
            name: 'cva',
            type: 'uint256',
          },
          {
            internalType: 'bool',
            name: 'pending',
            type: 'bool',
          },
        ],
        internalType: 'struct SettlementState[]',
        name: '',
        type: 'tuple[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint256',
        name: 'symbolId',
        type: 'uint256',
      },
    ],
    name: 'getSymbol',
    outputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'symbolId',
            type: 'uint256',
          },
          {
            internalType: 'string',
            name: 'name',
            type: 'string',
          },
          {
            internalType: 'bool',
            name: 'isValid',
            type: 'bool',
          },
          {
            internalType: 'uint256',
            name: 'minAcceptableQuoteValue',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'minAcceptablePortionLF',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'tradingFee',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'maxLeverage',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'fundingRateEpochDuration',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'fundingRateWindowTime',
            type: 'uint256',
          },
        ],
        internalType: 'struct Symbol',
        name: '',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint256',
        name: 'start',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'size',
        type: 'uint256',
      },
    ],
    name: 'getSymbols',
    outputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'symbolId',
            type: 'uint256',
          },
          {
            internalType: 'string',
            name: 'name',
            type: 'string',
          },
          {
            internalType: 'bool',
            name: 'isValid',
            type: 'bool',
          },
          {
            internalType: 'uint256',
            name: 'minAcceptableQuoteValue',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'minAcceptablePortionLF',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'tradingFee',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'maxLeverage',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'fundingRateEpochDuration',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'fundingRateWindowTime',
            type: 'uint256',
          },
        ],
        internalType: 'struct Symbol[]',
        name: '',
        type: 'tuple[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
      {
        internalType: 'bytes32',
        name: 'role',
        type: 'bytes32',
      },
    ],
    name: 'hasRole',
    outputs: [
      {
        internalType: 'bool',
        name: '',
        type: 'bool',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'affiliate',
        type: 'address',
      },
    ],
    name: 'isAffiliate',
    outputs: [
      {
        internalType: 'bool',
        name: '',
        type: 'bool',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'isPartyALiquidated',
    outputs: [
      {
        internalType: 'bool',
        name: '',
        type: 'bool',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
    ],
    name: 'isPartyB',
    outputs: [
      {
        internalType: 'bool',
        name: '',
        type: 'bool',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyB',
        type: 'address',
      },
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'isPartyBLiquidated',
    outputs: [
      {
        internalType: 'bool',
        name: '',
        type: 'bool',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
    ],
    name: 'isSuspended',
    outputs: [
      {
        internalType: 'bool',
        name: '',
        type: 'bool',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'senderPartyB',
        type: 'address',
      },
      {
        internalType: 'address',
        name: 'targetPartyB',
        type: 'address',
      },
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'lastUpnlSettlementTimestamp',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'liquidationTimeout',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'liquidatorShare',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'nonceOfPartyA',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyB',
        type: 'address',
      },
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'nonceOfPartyB',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'partyAPositionsCount',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'partyAStats',
    outputs: [
      {
        internalType: 'bool',
        name: '',
        type: 'bool',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyB',
        type: 'address',
      },
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'partyBLiquidationTimestamp',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyB',
        type: 'address',
      },
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
    ],
    name: 'partyBPositionsCount',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'pauseState',
    outputs: [
      {
        internalType: 'bool',
        name: 'globalPaused',
        type: 'bool',
      },
      {
        internalType: 'bool',
        name: 'liquidationPaused',
        type: 'bool',
      },
      {
        internalType: 'bool',
        name: 'accountingPaused',
        type: 'bool',
      },
      {
        internalType: 'bool',
        name: 'partyBActionsPaused',
        type: 'bool',
      },
      {
        internalType: 'bool',
        name: 'partyAActionsPaused',
        type: 'bool',
      },
      {
        internalType: 'bool',
        name: 'internalTransferPaused',
        type: 'bool',
      },
      {
        internalType: 'bool',
        name: 'emergencyMode',
        type: 'bool',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'pendingQuotesValidLength',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'partyA',
        type: 'address',
      },
      {
        internalType: 'uint256',
        name: 'start',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'size',
        type: 'uint256',
      },
    ],
    name: 'quoteIdsOf',
    outputs: [
      {
        internalType: 'uint256[]',
        name: '',
        type: 'uint256[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
    ],
    name: 'quotesLength',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'settlementCooldown',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint256[]',
        name: 'symbolIds',
        type: 'uint256[]',
      },
    ],
    name: 'symbolNameById',
    outputs: [
      {
        internalType: 'string[]',
        name: '',
        type: 'string[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint256[]',
        name: 'quoteIds',
        type: 'uint256[]',
      },
    ],
    name: 'symbolNameByQuoteId',
    outputs: [
      {
        internalType: 'string[]',
        name: '',
        type: 'string[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint256[]',
        name: 'quoteIds',
        type: 'uint256[]',
      },
    ],
    name: 'symbolsByQuoteId',
    outputs: [
      {
        components: [
          {
            internalType: 'uint256',
            name: 'symbolId',
            type: 'uint256',
          },
          {
            internalType: 'string',
            name: 'name',
            type: 'string',
          },
          {
            internalType: 'bool',
            name: 'isValid',
            type: 'bool',
          },
          {
            internalType: 'uint256',
            name: 'minAcceptableQuoteValue',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'minAcceptablePortionLF',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'tradingFee',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'maxLeverage',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'fundingRateEpochDuration',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'fundingRateWindowTime',
            type: 'uint256',
          },
        ],
        internalType: 'struct Symbol[]',
        name: '',
        type: 'tuple[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'bytes32',
        name: 'hash',
        type: 'bytes32',
      },
      {
        components: [
          {
            internalType: 'uint256',
            name: 'signature',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: 'owner',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'nonce',
            type: 'address',
          },
        ],
        internalType: 'struct SchnorrSign',
        name: 'sign',
        type: 'tuple',
      },
      {
        internalType: 'bytes',
        name: 'gatewaySignature',
        type: 'bytes',
      },
    ],
    name: 'verifyMuonTSSAndGateway',
    outputs: [],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
    ],
    name: 'withdrawCooldownOf',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
] as const
