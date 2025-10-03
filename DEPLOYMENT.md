# Deployment Guide - Stellar Campus Treasury DAO

This guide covers deploying the Stellar Campus Treasury DAO application and smart contracts.

## Prerequisites

### Development Environment
- Node.js 18+
- Rust toolchain
- Soroban CLI
- Git

### Stellar Requirements
- Stellar testnet account (for development)
- Stellar mainnet account (for production)
- Freighter wallet extension

## Frontend Deployment

### 1. Build the Application
```bash
npm install
npm run build
```

### 2. Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### 3. Deploy to Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=dist
```

### 4. Deploy to GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts
"deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

## Smart Contract Deployment

### 1. Install Soroban CLI
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
cargo install --locked soroban-cli
```

### 2. Configure Network
```bash
# Add testnet
soroban network add testnet \
  --rpc-url https://soroban-testnet.stellar.org:443 \
  --network-passphrase "Test SDF Network ; September 2015"

# Add mainnet
soroban network add mainnet \
  --rpc-url https://soroban-mainnet.stellar.org:443 \
  --network-passphrase "Public Global Stellar Network ; September 2015"
```

### 3. Build Contract
```bash
cd contracts/dao
cargo build --target wasm32-unknown-unknown --release
```

### 4. Deploy Contract
```bash
# Deploy to testnet
soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/dao.wasm \
  --source-account <ADMIN_KEYPAIR> \
  --network testnet

# Deploy to mainnet (production)
soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/dao.wasm \
  --source-account <ADMIN_KEYPAIR> \
  --network mainnet
```

### 5. Initialize Contract
```bash
# Initialize on testnet
soroban contract invoke \
  --id <CONTRACT_ID> \
  --source-account <ADMIN_KEYPAIR> \
  --network testnet \
  -- initialize \
  --admin <ADMIN_ADDRESS>

# Initialize on mainnet
soroban contract invoke \
  --id <CONTRACT_ID> \
  --source-account <ADMIN_KEYPAIR> \
  --network mainnet \
  -- initialize \
  --admin <ADMIN_ADDRESS>
```

## Environment Configuration

### 1. Create Environment Files
```bash
# .env.development
VITE_STELLAR_NETWORK=testnet
VITE_CONTRACT_ADDRESS=<TESTNET_CONTRACT_ID>
VITE_HORIZON_URL=https://horizon-testnet.stellar.org

# .env.production
VITE_STELLAR_NETWORK=mainnet
VITE_CONTRACT_ADDRESS=<MAINNET_CONTRACT_ID>
VITE_HORIZON_URL=https://horizon.stellar.org
```

### 2. Update Contract Service
Update `src/services/contractService.ts` with your contract addresses:
```typescript
const CONTRACT_ADDRESS = process.env.VITE_CONTRACT_ADDRESS || 'YOUR_CONTRACT_ID';
const NETWORK_PASSPHRASE = process.env.VITE_STELLAR_NETWORK === 'mainnet' 
  ? Networks.PUBLIC 
  : Networks.TESTNET;
```

## Security Configuration

### 1. Admin Key Management
- Use hardware wallets for admin keys
- Implement multi-signature for treasury operations
- Regular key rotation

### 2. Access Control
- Set up committee member roles
- Implement role-based permissions
- Monitor access logs

### 3. Fund Management
- Start with small treasury amounts
- Implement gradual fund allocation
- Regular treasury audits

## Monitoring and Maintenance

### 1. Health Checks
```bash
# Check contract status
soroban contract invoke \
  --id <CONTRACT_ID> \
  --network <NETWORK> \
  -- get_treasury_funds

# Check proposal count
soroban contract invoke \
  --id <CONTRACT_ID> \
  --network <NETWORK> \
  -- get_all_proposals
```

### 2. Logging
- Monitor contract events
- Track proposal creation and voting
- Monitor fund allocations

### 3. Backup
- Regular contract state backups
- Proposal history archiving
- Treasury fund tracking

## Production Checklist

### Pre-Deployment
- [ ] Smart contracts tested on testnet
- [ ] Frontend tested with testnet contracts
- [ ] Security audit completed
- [ ] Admin keys secured
- [ ] Environment variables configured

### Deployment
- [ ] Deploy smart contracts to mainnet
- [ ] Initialize contracts with admin
- [ ] Deploy frontend to production
- [ ] Configure domain and SSL
- [ ] Set up monitoring

### Post-Deployment
- [ ] Test all functionality
- [ ] Verify contract interactions
- [ ] Monitor for issues
- [ ] Set up alerts
- [ ] Document any issues

## Troubleshooting

### Common Issues

1. **Contract Deployment Fails**
   - Check account balance
   - Verify network configuration
   - Ensure contract is properly built

2. **Frontend Can't Connect**
   - Verify contract address
   - Check network configuration
   - Ensure Freighter is installed

3. **Voting Issues**
   - Check user role assignment
   - Verify proposal status
   - Check voting deadline

### Support
- Check Stellar documentation
- Review Soroban guides
- Contact development team

## Security Considerations

1. **Never commit private keys**
2. **Use environment variables for sensitive data**
3. **Implement proper access controls**
4. **Regular security audits**
5. **Monitor for suspicious activity**

## Performance Optimization

1. **Contract Optimization**
   - Minimize storage operations
   - Optimize function calls
   - Use efficient data structures

2. **Frontend Optimization**
   - Implement caching
   - Optimize bundle size
   - Use lazy loading

3. **Network Optimization**
   - Use appropriate network
   - Implement retry logic
   - Handle network errors gracefully

