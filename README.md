# Stellar Campus Treasury DAO

A fully functional, collaborative, and secure student government treasury on Soroban / Stellar, where committee members create proposals, students vote, and funds are automatically allocated based on results.

## Features

### User Authentication & Role Selection
- Login system (email or wallet-based) for all users
- Role selection during signup/login:
  - **Committee Member**: Can create proposals, set deadlines, view fund allocation
  - **Student**: Can vote on proposals and view results
  - **Observer**: Read-only access to proposals, votes, and fund allocations
- Role-based access enforced both on frontend and in smart contracts

### DAO Smart Contract (Soroban)
- Committee members create proposals with title, description, funding amount, and voting deadline
- Students vote using Stellar wallets
- Votes weighted equally or by contribution
- Automatic fund allocation to proposals that pass
- Prevent double voting and unauthorized proposal creation
- Track proposal history and voting results on-chain

### Frontend / Dashboard (React + Tailwind)
- **Committee Dashboard**: Create proposals, manage deadlines, monitor funds
- **Student Dashboard**: Browse proposals, vote, view results
- **Observer Dashboard**: View proposals and fund allocation history (read-only)
- Visual elements: vote counters, progress bars, fund allocation charts, proposal history
- Wallet integration: connect Stellar wallets (Phantom/Freighter)

### Security & Transparency
- All votes, proposal creation, and fund allocations recorded on Stellar blockchain
- Transparent display of funds allocated per proposal
- Smart contract prevents unauthorized actions

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Stellar wallet (Freighter recommended)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd stellar-campus-funds-main
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:8080](http://localhost:8080) in your browser

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Landing section
│   ├── ProposalCard.tsx # Proposal display component
│   └── ...
├── contexts/           # React contexts for state management
│   ├── WalletContext.tsx    # Wallet connection state
│   ├── ProposalsContext.tsx # Proposals state
│   └── LanguageContext.tsx  # Internationalization
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
└── assets/             # Static assets
```

## Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Blockchain**: Stellar, Soroban smart contracts
- **State Management**: React Context API
- **UI Components**: Radix UI primitives
- **Build Tool**: Vite
- **Package Manager**: npm

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the GitHub repository.