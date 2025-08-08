# PromptVault 🗄️

**Decentralized Prompt Storage for AI Apps**

PromptVault is a simple web application that allows users to save, retrieve, and share AI prompts (e.g., ChatGPT or Stable Diffusion prompts) securely and permanently using IPFS decentralized storage via Pinata.

## 🌟 Features

### Core Features (MVP)
- **Prompt Uploader**: Save AI prompts with metadata (model type, tags, author) to IPFS
- **Prompt Viewer**: Browse and view previously uploaded prompts with full metadata
- **Prompt Sharing**: Share prompts via CID or IPFS links for decentralized access
- **Prompt Importer**: Import prompts from IPFS using CID or full IPFS URLs
- **Local Storage**: IndexedDB storage for quick access to your uploaded prompts

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd promptvault
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.local.example` to `.env.local`
   - Get your Pinata JWT token from [Pinata Dashboard](https://app.pinata.cloud/developers/api-keys)
   - Add your credentials to `.env.local`:
   ```
   PINATA_JWT=your_pinata_jwt_token
   NEXT_PUBLIC_GATEWAY_URL=your_gateway_domain  # optional
   ```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📊 Sample Prompt Data Structure

```json
{
  "id": "uuid-generated-id",
  "title": "Summarize Legal Documents",
  "prompt": "Summarize the following legal document into bullet points...",
  "model": "gpt-4",
  "tags": ["legal", "summarization"],
  "author": "Your Name",
  "timestamp": "2025-08-08T10:30:00Z",
  "cid": "bafybeih..." // Added after upload
}
```

## 🔄 How It Works

1. **Upload**: Write your prompt with metadata → Upload to IPFS via Pinata API → Get permanent CID
2. **Store**: CID stored locally in IndexedDB for quick access
3. **Share**: Share the CID or full IPFS URL with others
4. **Import**: Others can import your prompt using the CID
5. **Retrieve**: Access prompts anytime via IPFS network

## 🎯 Use Cases

- **AI Developers**: Store and share prompt templates
- **Content Creators**: Archive successful prompts for different AI models
- **Teams**: Collaborate on prompt engineering with decentralized sharing
- **Researchers**: Build permanent, citable prompt datasets

## 🌐 IPFS Integration

This project showcases IPFS capabilities for:
- **Permanent Storage**: Your prompts are stored on the decentralized web
- **Global Access**: Access from anywhere via IPFS gateways
- **Censorship Resistance**: No single point of failure
- **AI + Data Infrastructure**: Supporting the AI development ecosystem

## 🏗️ Architecture

### Client-Side
- React components for UI interactions
- Local IndexedDB storage for quick access
- Fetch API calls to Next.js API routes

### Server-Side API Routes
- `/api/prompts/upload` - Upload prompts to Pinata
- `/api/prompts/list` - List uploaded prompts
- `/api/prompts/test` - Test Pinata connection

### IPFS Storage
- Prompts stored as JSON on IPFS
- Metadata includes author, model, tags, timestamp
- Accessible via Pinata gateway or any IPFS gateway

## 📝 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Pinata](https://pinata.cloud/) for IPFS pinning service
- [IPFS](https://ipfs.io/) for decentralized storage
- [Next.js](https://nextjs.org/) for the React framework
- [TailwindCSS](https://tailwindcss.com/) for styling
