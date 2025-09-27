## 0G Image Studio

Prototype image editing platform that demonstrates how 0G Compute, Storage, and INFT primitives can power a community-driven creative tool. Because 0G Compute testnet is currently offline, the app temporarily funnels GPU-bound edits through OpenAI’s `gpt-image-1` endpoint while maintaining the metadata and audit trail needed for a future 0G deployment.

### Feature Overview
- Drag-and-drop image upload with live preview
- EXIF metadata extraction via `exifreader`
- OpenAI-based editing pipeline that submits base64 payloads and captures instructions for 0G audit trails
- XMP sidecar generator that records edit operations, ready to persist in 0G Storage
- Creator XP tracking, persona presets, and session history for community engagement
- Placeholder actions for INFT minting and NFT conversion once 0G services are reachable

### 0G Integration Blueprint
- **0G Compute:** Replace the OpenAI proxy with the 0G Inference SDK when GPU marketplace access is restored. Route edits and fine-tunes through verifiable compute with TEE-backed integrity proofs.
- **0G Storage:** Store originals, edited outputs, XMP sidecars, and XP attestations in the decentralized storage layer. Reuse patterns from the `0g-storage-ts-starter-kit` for upload and retrieval.
- **INFTs:** Mint intelligent NFTs directly from edit sessions. Attach provenance and dynamic behaviors powered by 0G compute receipts.

### Local Development
1. Install dependencies
   ```bash
   npm install
   ```
2. Configure environment variables
   ```bash
   cp .env.example .env.local
   # set OPENAI_API_KEY=...
   ```
3. Run the dev server
   ```bash
   npm run dev
   ```
4. Navigate to `http://localhost:3000`, upload an image, and describe your desired edits.

### Environment Variables
- `OPENAI_API_KEY`: Temporary key for the image edit proxy. Swap for 0G credentials when compute access resumes.

### Roadmap
- Integrate 0G Inference SDK for live inference and fine-tuning jobs
- Implement backend routes that persist assets + sidecars to 0G Storage with verifiable receipts
- Ship INFT minting flow and creator dashboards driven by on-chain XP
- Introduce collaborative editing queues, leaderboards, and rewards anchored by 0G compute proofs
