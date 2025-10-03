import { Contract, Networks, TransactionBuilder, Operation, Keypair, Server } from '@stellar/stellar-sdk';

// Contract configuration
const CONTRACT_ADDRESS = 'CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQAHHXCN3A3M'; // Replace with actual contract address
const NETWORK_PASSPHRASE = Networks.TESTNET; // Use TESTNET for development

// Initialize Stellar server
const server = new Server('https://horizon-testnet.stellar.org');

export interface ContractProposal {
  id: number;
  title: string;
  description: string;
  requested_amount: string;
  votes_for: number;
  votes_against: number;
  total_votes: number;
  end_date: string;
  status: 'active' | 'passed' | 'rejected' | 'pending';
  proposer: string;
  voted_by: string[];
}

export interface ContractUserRole {
  Committee: 'committee';
  Student: 'student';
  Observer: 'observer';
}

export class ContractService {
  private contract: Contract;

  constructor() {
    this.contract = new Contract(CONTRACT_ADDRESS);
  }

  /**
   * Initialize the DAO contract
   */
  async initializeContract(adminKeypair: Keypair): Promise<string> {
    try {
      const account = await server.loadAccount(adminKeypair.publicKey());
      
      const transaction = new TransactionBuilder(account, {
        fee: '100',
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          this.contract.call('initialize', adminKeypair.publicKey())
        )
        .setTimeout(30)
        .build();

      transaction.sign(adminKeypair);
      const result = await server.submitTransaction(transaction);
      return result.hash;
    } catch (error) {
      console.error('Failed to initialize contract:', error);
      throw error;
    }
  }

  /**
   * Set user role
   */
  async setUserRole(userKeypair: Keypair, userAddress: string, role: string): Promise<string> {
    try {
      const account = await server.loadAccount(userKeypair.publicKey());
      
      const transaction = new TransactionBuilder(account, {
        fee: '100',
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          this.contract.call('set_user_role', userAddress, role)
        )
        .setTimeout(30)
        .build();

      transaction.sign(userKeypair);
      const result = await server.submitTransaction(transaction);
      return result.hash;
    } catch (error) {
      console.error('Failed to set user role:', error);
      throw error;
    }
  }

  /**
   * Get user role
   */
  async getUserRole(userAddress: string): Promise<string | null> {
    try {
      const result = await this.contract.call('get_user_role', userAddress);
      return result;
    } catch (error) {
      console.error('Failed to get user role:', error);
      return null;
    }
  }

  /**
   * Create a new proposal
   */
  async createProposal(
    proposerKeypair: Keypair,
    title: string,
    description: string,
    requestedAmount: string,
    endDate: string
  ): Promise<string> {
    try {
      const account = await server.loadAccount(proposerKeypair.publicKey());
      
      const transaction = new TransactionBuilder(account, {
        fee: '100',
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          this.contract.call(
            'create_proposal',
            proposerKeypair.publicKey(),
            title,
            description,
            requestedAmount,
            endDate
          )
        )
        .setTimeout(30)
        .build();

      transaction.sign(proposerKeypair);
      const result = await server.submitTransaction(transaction);
      return result.hash;
    } catch (error) {
      console.error('Failed to create proposal:', error);
      throw error;
    }
  }

  /**
   * Vote on a proposal
   */
  async vote(
    voterKeypair: Keypair,
    proposalId: number,
    voteFor: boolean
  ): Promise<string> {
    try {
      const account = await server.loadAccount(voterKeypair.publicKey());
      
      const transaction = new TransactionBuilder(account, {
        fee: '100',
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          this.contract.call('vote', voterKeypair.publicKey(), proposalId, voteFor)
        )
        .setTimeout(30)
        .build();

      transaction.sign(voterKeypair);
      const result = await server.submitTransaction(transaction);
      return result.hash;
    } catch (error) {
      console.error('Failed to vote:', error);
      throw error;
    }
  }

  /**
   * Get proposal details
   */
  async getProposal(proposalId: number): Promise<ContractProposal | null> {
    try {
      const result = await this.contract.call('get_proposal', proposalId);
      return result;
    } catch (error) {
      console.error('Failed to get proposal:', error);
      return null;
    }
  }

  /**
   * Get all proposals
   */
  async getAllProposals(): Promise<ContractProposal[]> {
    try {
      const result = await this.contract.call('get_all_proposals');
      return result;
    } catch (error) {
      console.error('Failed to get all proposals:', error);
      return [];
    }
  }

  /**
   * Execute proposal (allocate funds if passed)
   */
  async executeProposal(executorKeypair: Keypair, proposalId: number): Promise<string> {
    try {
      const account = await server.loadAccount(executorKeypair.publicKey());
      
      const transaction = new TransactionBuilder(account, {
        fee: '100',
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          this.contract.call('execute_proposal', proposalId)
        )
        .setTimeout(30)
        .build();

      transaction.sign(executorKeypair);
      const result = await server.submitTransaction(transaction);
      return result.hash;
    } catch (error) {
      console.error('Failed to execute proposal:', error);
      throw error;
    }
  }

  /**
   * Get treasury funds
   */
  async getTreasuryFunds(): Promise<string> {
    try {
      const result = await this.contract.call('get_treasury_funds');
      return result;
    } catch (error) {
      console.error('Failed to get treasury funds:', error);
      return '0';
    }
  }

  /**
   * Add funds to treasury (admin only)
   */
  async addTreasuryFunds(adminKeypair: Keypair, amount: string): Promise<string> {
    try {
      const account = await server.loadAccount(adminKeypair.publicKey());
      
      const transaction = new TransactionBuilder(account, {
        fee: '100',
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          this.contract.call('add_treasury_funds', adminKeypair.publicKey(), amount)
        )
        .setTimeout(30)
        .build();

      transaction.sign(adminKeypair);
      const result = await server.submitTransaction(transaction);
      return result.hash;
    } catch (error) {
      console.error('Failed to add treasury funds:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const contractService = new ContractService();

