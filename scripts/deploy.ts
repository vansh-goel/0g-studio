import { createPublicClient, createWalletClient, http, getContract, parseEther } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { hardhat } from "viem/chains";

async function main() {
    // Use the first Hardhat account
    const deployer = privateKeyToAccount("0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80");

    const publicClient = createPublicClient({
        chain: hardhat,
        transport: http(),
    });

    const walletClient = createWalletClient({
        account: deployer,
        chain: hardhat,
        transport: http(),
    });

    console.log("Deploying contracts with the account:", deployer.address);
    console.log("Account balance:", (await publicClient.getBalance({ address: deployer.address })).toString());

    // Deploy MemeTokenFactory
    const memeTokenFactoryHash = await walletClient.deployContract({
        abi: [], // We'll need to get this from artifacts
        bytecode: "0x", // We'll need to get this from artifacts
        account: deployer,
    });

    console.log("MemeTokenFactory deployment hash:", memeTokenFactoryHash);

    // Deploy ExperienceNFT

    // Level configuration
    const xpThresholds = [0, 100, 300, 600];
    const metadataURIs = [
        "ipfs://placeholder-apprentice",
        "ipfs://placeholder-artisan",
        "ipfs://placeholder-maestro",
        "ipfs://placeholder-visionary"
    ];

    const experienceNFT = await ExperienceNFT.deploy(xpThresholds, metadataURIs);
    await experienceNFT.waitForDeployment();

    console.log("ExperienceNFT deployed to:", await experienceNFT.getAddress());

    // Set experience manager if provided
    if (process.env.XP_MANAGER_ADDRESS) {
        console.log("Setting experience manager:", process.env.XP_MANAGER_ADDRESS);
        await experienceNFT.setExperienceManager(process.env.XP_MANAGER_ADDRESS, true);
    }

    // Save deployment addresses
    console.log("\n=== Deployment Summary ===");
    console.log("MemeTokenFactory:", await memeTokenFactory.getAddress());
    console.log("ExperienceNFT:", await experienceNFT.getAddress());
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
