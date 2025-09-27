# Lighthouse Storage Setup

## Get Your Lighthouse API Key

1. Visit [Lighthouse Storage](https://lighthouse.storage)
2. Sign up for an account
3. Go to your dashboard and create an API key
4. Copy the API key

## Configure Your Environment

1. Copy the `.env.example` file to `.env.local`:
   ```bash
   cp env.example .env.local
   ```

2. Add your Lighthouse API key to `.env.local`:
   ```
   NEXT_PUBLIC_LIGHTHOUSE_API_KEY=your_actual_api_key_here
   ```

3. Restart your development server:
   ```bash
   npm run dev
   ```

## Testing

Once configured, the NFT minting feature will:
- Upload your edited images to IPFS via Lighthouse
- Create metadata with your experience points and editing details
- Store everything permanently on the decentralized network
- Provide you with IPFS URLs for your NFT assets

## Troubleshooting

If you get "Lighthouse API key not configured" error:
- Make sure you've set the environment variable correctly
- Restart your development server after adding the key
- Check that the key is valid on the Lighthouse dashboard
