# Stellar Campus Treasury DAO - Smart Contracts

This directory contains the Soroban smart contracts that power the Stellar Campus Treasury DAO.

## Contract Overview

### DAO Contract (`dao.rs`)

The main DAO contract implements the core functionality for:
- User role management (Committee, Student, Observer)
- Proposal creation and management
- Voting system with integrity checks
- Automatic fund allocation
- Treasury management

## Contract Functions

### Initialization
- `initialize(admin: Address)` - Initialize the DAO with an admin address

### User Management
- `set_user_role(user: Address, role: UserRole)` - Set user role
- `get_user_role(user: Address) -> Option<UserRole>` - Get user role

### Proposal Management
- `create_proposal(proposer: Address, title: String, description: String, requested_amount: i128, end_date: u64) -> u32` - Create new proposal
- `get_proposal(proposal_id: u32) -> Option<Proposal>` - Get proposal details
- `get_all_proposals() -> Vec<Proposal>` - Get all proposals

### Voting
- `vote(voter: Address, proposal_id: u32, vote_for: bool) -> bool` - Vote on proposal
- `execute_proposal(proposal_id: u32) -> bool` - Execute proposal (allocate funds if passed)

### Treasury Management
- `get_treasury_funds() -> i128` - Get current treasury funds
- `add_treasury_funds(admin: Address, amount: i128)` - Add funds to treasury (admin only)

## Data Structures

### Proposal
```rust
pub struct Proposal {
    pub id: u32,
    pub title: String,
    pub description: String,
    pub requested_amount: i128,
    pub votes_for: u32,
    pub votes_against: u32,
    pub total_votes: u32,
    pub end_date: u64,
    pub status: ProposalStatus,
    pub proposer: Address,
    pub voted_by: Vec<Address>,
}
```

### ProposalStatus
```rust
pub enum ProposalStatus {
    Active,
    Passed,
    Rejected,
    Pending,
}
```

### UserRole
```rust
pub enum UserRole {
    Committee,
    Student,
    Observer,
}
```

## Security Features

1. **Role-based Access Control**: Only committee members can create proposals
2. **Vote Integrity**: Prevents double voting by tracking voted addresses
3. **Deadline Enforcement**: Automatic proposal execution after deadline
4. **Fund Validation**: Ensures sufficient treasury funds before allocation
5. **Admin Controls**: Only admin can add funds to treasury

## Deployment

### Prerequisites
- Rust toolchain
- Soroban CLI
- Stellar testnet account

### Build Contract
```bash
cd contracts/dao
cargo build --target wasm32-unknown-unknown --release
```

### Deploy Contract
```bash
soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/dao.wasm \
  --source-account <ADMIN_KEYPAIR> \
  --network testnet
```

### Initialize Contract
```bash
soroban contract invoke \
  --id <CONTRACT_ID> \
  --source-account <ADMIN_KEYPAIR> \
  --network testnet \
  -- initialize \
  --admin <ADMIN_ADDRESS>
```

## Testing

Run the contract tests:
```bash
cd contracts/dao
cargo test
```

## Network Configuration

- **Testnet**: `https://horizon-testnet.stellar.org`
- **Mainnet**: `https://horizon.stellar.org`

## Security Considerations

1. **Access Control**: All functions validate user roles
2. **Input Validation**: All inputs are validated before processing
3. **State Consistency**: Contract state is always consistent
4. **Audit Trail**: All actions are recorded on-chain
5. **Fund Safety**: Funds can only be allocated through proper voting process

## Integration

The contract integrates with the frontend through:
- `contractService.ts` - Contract interaction service
- `securityService.ts` - Security and audit service
- `WalletContext.tsx` - Wallet connection management

## Monitoring

The contract provides comprehensive monitoring through:
- Proposal status tracking
- Vote integrity verification
- Fund allocation transparency
- Security audit reports
- Suspicious activity detection

