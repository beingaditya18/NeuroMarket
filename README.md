# NeuroMarket - Decentralized AI Marketplace

A revolutionary decentralized AI marketplace that enables researchers to monetize AI models while providing developers with affordable access to cutting-edge AI capabilities. Built with Next.js 14, optimized for Vercel's serverless platform, and designed to work entirely with free-tier services.

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ 
- npm or yarn
- Git

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/neuromarket.git
   cd neuromarket
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   npm run setup:env
   ```
   
   Edit `.env.local` with your actual API keys and configuration values. See [Environment Variables](#environment-variables) section for details.

4. **Check environment configuration**
   ```bash
   npm run check:env
   ```

5. **Initialize database**
   ```bash
   npm run db:migrate
   npm run db:seed
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Fork this repository** to your GitHub account

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your forked repository
   - Vercel will automatically detect Next.js configuration

3. **Configure environment variables** in Vercel dashboard
   - Copy variables from `.env.example`
   - Set up required services (see [Services Setup](#services-setup))

4. **Deploy**
   ```bash
   npm run vercel:deploy
   ```

### Manual Deployment

```bash
# Build the application
npm run build

# Deploy to Vercel
npm run vercel:deploy
```

## 🔧 Environment Variables

### Required Variables

| Variable | Description | Where to Get |
|----------|-------------|--------------|
| `NEXTAUTH_SECRET` | Authentication secret | Generate with `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Your app URL | Your domain or Vercel URL |
| `KV_REST_API_URL` | Vercel KV database URL | Vercel KV dashboard |
| `KV_REST_API_TOKEN` | Vercel KV token | Vercel KV dashboard |
| `WEB3_STORAGE_TOKEN` | IPFS storage token | [web3.storage](https://web3.storage) |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | WalletConnect ID | [WalletConnect Cloud](https://cloud.walletconnect.com) |

### Optional but Recommended

| Variable | Description | Free Tier Limits |
|----------|-------------|------------------|
| `HUGGINGFACE_API_TOKEN` | AI model inference | Rate limited |
| `PINATA_API_KEY` | IPFS backup service | 1GB storage |
| `SENTRY_DSN` | Error tracking | 5K errors/month |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Analytics | Unlimited |
| `UPSTASH_REDIS_REST_URL` | Rate limiting | 10K requests/month |

## 🛠 Services Setup

### 1. Vercel KV Database
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Navigate to Storage → Create → KV
3. Copy the connection details to your environment variables

### 2. Web3.Storage (IPFS)
1. Sign up at [web3.storage](https://web3.storage)
2. Create an API token
3. Add to `WEB3_STORAGE_TOKEN`

### 3. WalletConnect
1. Create project at [WalletConnect Cloud](https://cloud.walletconnect.com)
2. Copy Project ID to `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`

### 4. Hugging Face (Optional)
1. Sign up at [huggingface.co](https://huggingface.co)
2. Generate API token in settings
3. Add to `HUGGINGFACE_API_TOKEN`

## 📁 Project Structure

```
neuromarket/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── api/            # API routes
│   │   ├── marketplace/    # Marketplace pages
│   │   └── dashboard/      # User dashboard
│   ├── components/         # React components
│   ├── lib/               # Utilities and services
│   │   ├── services/      # External service integrations
│   │   └── auth/          # Authentication logic
│   ├── test/              # Test files
│   │   ├── properties/    # Property-based tests
│   │   └── services/      # Service unit tests
│   └── types/             # TypeScript type definitions
├── scripts/               # Build and deployment scripts
├── .github/workflows/     # CI/CD workflows
└── public/               # Static assets
```

## 🧪 Testing

### Run All Tests
```bash
npm run validate
```

### Individual Test Commands
```bash
# Unit tests
npm run test

# Property-based tests
npm run test src/test/properties/

# End-to-end tests
npm run test:e2e

# Type checking
npm run type-check

# Linting
npm run lint

# Code formatting
npm run format
```

### Test Coverage
```bash
npm run test:coverage
```

## 🎭 Demo Mode

The application includes a comprehensive demo mode that works without real payments or blockchain transactions:

- **Sample AI Models**: Pre-loaded with realistic AI models
- **Mock Blockchain**: Simulated wallet connections and transactions
- **Fake Payments**: Demo payment flows without real money
- **Sample Data**: Users, ratings, and usage statistics

Enable demo mode by setting:
```bash
NEXT_PUBLIC_DEMO_MODE=true
```

## 🔄 Development Workflow

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Fix linting issues |
| `npm run format` | Format code with Prettier |
| `npm run type-check` | Check TypeScript types |
| `npm run validate` | Run all checks and tests |
| `npm run vercel:dev` | Start Vercel development |
| `npm run check:env` | Validate environment variables |
| `npm run db:migrate` | Initialize database schema |
| `npm run db:seed` | Populate with demo data |

### Git Workflow

1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes and commit: `git commit -m "Add your feature"`
3. Push branch: `git push origin feature/your-feature`
4. Create pull request
5. Automated tests run on PR
6. Preview deployment created automatically
7. Merge to main triggers production deployment

## 📊 Performance

### Lighthouse Scores Target
- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 90+

### Bundle Size Optimization
- Code splitting enabled
- Dynamic imports for large components
- Image optimization with Next.js
- Tree shaking for unused code

## 🔒 Security

### Security Features
- HTTPS enforcement
- Input validation with Zod
- XSS protection
- CSRF protection
- Rate limiting
- Secure environment variables

### Security Best Practices
- Regular dependency updates
- Security headers configured
- API route protection
- User input sanitization
- Error handling without information leakage

## 🚨 Troubleshooting

### Common Issues

**Environment Variables Not Loading**
```bash
# Check if .env.local exists
ls -la .env.local

# Validate environment variables
npm run check:env
```

**Database Connection Issues**
```bash
# Verify KV credentials
npm run db:migrate
```

**Build Failures**
```bash
# Clear cache and reinstall
npm run clean
npm install
npm run build
```

**Vercel Deployment Issues**
```bash
# Check Vercel configuration
vercel --debug
```

### Getting Help

1. Check the [Issues](https://github.com/your-username/neuromarket/issues) page
2. Review the [Documentation](./docs/)
3. Join our [Discord Community](https://discord.gg/neuromarket)
4. Contact support: support@neuromarket.com

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

### Development Setup for Contributors

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing framework
- [Vercel](https://vercel.com/) for hosting and serverless functions
- [Web3.Storage](https://web3.storage/) for decentralized file storage
- [Hugging Face](https://huggingface.co/) for AI model inference
- All the open-source contributors who made this possible

---

**Built with ❤️ by the NeuroMarket team**