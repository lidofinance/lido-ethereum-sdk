import { getContractAddress, isAddressEqual } from 'viem';
import type { Address } from 'viem';

export const isFactoryPair = (
  factory: Address,
  factoryNonce: number,
  vault: Address,
  dashboard: Address,
): boolean => {
  const addressAt = (nonce: number) =>
    getContractAddress({ from: factory, nonce: BigInt(nonce) });

  for (let nonce = 1; nonce < factoryNonce - 1; nonce++) {
    if (isAddressEqual(addressAt(nonce), vault)) {
      return isAddressEqual(addressAt(nonce + 1), dashboard);
    }
  }
  return false;
};
