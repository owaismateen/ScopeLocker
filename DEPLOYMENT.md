# Deploying ScopeLocker on Monad Testnet

## Network Configurations
- **Network Name**: Monad Testnet
- **RPC URL**: `https://testnet-rpc.monad.xyz`
- **Chain ID**: `10143` (hex: `0x279f`)
- **Currency Symbol**: `MON`
- **Block Explorer**: `https://testnet.monadexplorer.com`

---

## Option 1: Deploying via Remix (Recommended/Easiest)

1. Open [Remix IDE](https://remix.ethereum.org/).
2. Create a new file named `ScopeLocker.sol` and paste the Solidity contract code.
3. Select the Solidity Compiler tab on the left. Set Compiler Version to `0.8.20` or higher and click **Compile**.
4. Install MetaMask in your browser and switch to the **Monad Testnet** network. Get faucet funds from the official Monad faucet.
5. In Remix, switch to the **Deploy & Run Transactions** tab.
6. Set the Environment to **Injected Provider - MetaMask**.
7. Confirm that the address shown matches your MetaMask wallet.
8. Click **Deploy**.
9. Approve the deployment transaction in MetaMask.
10. Once confirmed, copy the deployed contract address and paste it into your `.env` configuration file in the project.

---

## Option 2: Deploying via Hardhat

1. Initialize a Hardhat project:
```bash
npm install --save-dev hardhat
npx hardhat init
```

2. Save your contract in `contracts/ScopeLocker.sol`.

3. Configure your `hardhat.config.js`:
```javascript
require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: "0.8.20",
  networks: {
    monadTestnet: {
      url: process.env.MONAD_RPC_URL || "https://testnet-rpc.monad.xyz",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      chainId: 10143
    }
  }
};
```

4. Create a deployment script `scripts/deploy.js`:
```javascript
const hre = require("hardhat");

async function main() {
  const ScopeLocker = await hre.ethers.getContractFactory("ScopeLocker");
  const locker = await ScopeLocker.deploy();
  await locker.waitForDeployment();
  console.log(await locker.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
```

5. Run the deployment command:
```bash
npx hardhat run scripts/deploy.js --network monadTestnet
```

---

## ScopeLocker ABI Reference

```json
[
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "locker",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "bytes32",
        "name": "briefHash",
        "type": "bytes32"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "timestamp",
        "type": "uint256"
      }
    ],
    "name": "BriefLocked",
    "type": "event"
  },
  {
    "inputs": [
      {
        "internalType": "bytes32",
        "name": "briefHash",
        "type": "bytes32"
      }
    ],
    "name": "isLocked",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "bytes32",
        "name": "briefHash",
        "type": "bytes32"
      }
    ],
    "name": "lockBrief",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "bytes32",
        "name": "",
        "type": "bytes32"
      }
    ],
    "name": "lockedBriefs",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
]
```
