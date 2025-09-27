# RPC Endpoint Options for Sepolia Testnet

If you're experiencing CORS or connection issues, try these alternative RPC endpoints:

## **Free Public RPCs (No API Key Required):**

### **Option 1: Tenderly (Recommended)**
```env
NEXT_PUBLIC_RPC_URL=https://sepolia.gateway.tenderly.co
```

### **Option 2: Alchemy (Free Tier)**
```env
NEXT_PUBLIC_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/demo
```

### **Option 3: Ankr**
```env
NEXT_PUBLIC_RPC_URL=https://rpc.ankr.com/eth_sepolia
```

### **Option 4: 1RPC**
```env
NEXT_PUBLIC_RPC_URL=https://1rpc.io/sepolia
```

## **Paid RPCs (Require API Key):**

### **Infura (Requires API Key)**
```env
NEXT_PUBLIC_RPC_URL=https://sepolia.infura.io/v3/YOUR_PROJECT_ID
```

### **Alchemy (Requires API Key)**
```env
NEXT_PUBLIC_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
```

## **How to Fix the Current Issue:**

1. **Create `.env.local` file** with one of the free options above
2. **Restart your development server**: `npm run dev`
3. **Clear browser cache** and try again

## **Troubleshooting:**

- **CORS errors**: Use a different RPC endpoint
- **Circuit breaker**: Try a different RPC or wait a few minutes
- **404 errors**: The RPC endpoint might be down, try another one

## **Recommended Setup:**

```env
# Use this in your .env.local file
NEXT_PUBLIC_CHAIN_ID=11155111
NEXT_PUBLIC_RPC_URL=https://sepolia.gateway.tenderly.co
```
