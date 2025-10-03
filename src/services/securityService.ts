import { contractService, ContractProposal } from './contractService';

export interface SecurityAudit {
  proposalId: string;
  timestamp: number;
  checks: SecurityCheck[];
  overallStatus: 'secure' | 'warning' | 'critical';
}

export interface SecurityCheck {
  name: string;
  status: 'pass' | 'fail' | 'warning';
  description: string;
  details?: string;
}

export interface VoteIntegrity {
  proposalId: string;
  totalVotes: number;
  uniqueVoters: number;
  duplicateVotes: number;
  suspiciousActivity: string[];
}

export interface FundTransparency {
  totalFunds: string;
  allocatedFunds: string;
  availableFunds: string;
  allocationHistory: AllocationRecord[];
}

export interface AllocationRecord {
  proposalId: string;
  amount: string;
  timestamp: number;
  status: 'allocated' | 'pending' | 'rejected';
}

export class SecurityService {
  /**
   * Perform comprehensive security audit on a proposal
   */
  async auditProposal(proposal: ContractProposal): Promise<SecurityAudit> {
    const checks: SecurityCheck[] = [];

    // Check 1: Proposal deadline validation
    const deadlineCheck = this.validateDeadline(proposal.end_date);
    checks.push(deadlineCheck);

    // Check 2: Amount validation
    const amountCheck = this.validateAmount(proposal.requested_amount);
    checks.push(amountCheck);

    // Check 3: Vote integrity
    const voteCheck = await this.checkVoteIntegrity(proposal);
    checks.push(voteCheck);

    // Check 4: Proposer validation
    const proposerCheck = this.validateProposer(proposal.proposer);
    checks.push(proposerCheck);

    // Check 5: Content validation
    const contentCheck = this.validateContent(proposal.title, proposal.description);
    checks.push(contentCheck);

    // Determine overall status
    const criticalFailures = checks.filter(c => c.status === 'fail').length;
    const warnings = checks.filter(c => c.status === 'warning').length;
    
    let overallStatus: 'secure' | 'warning' | 'critical';
    if (criticalFailures > 0) {
      overallStatus = 'critical';
    } else if (warnings > 0) {
      overallStatus = 'warning';
    } else {
      overallStatus = 'secure';
    }

    return {
      proposalId: proposal.id.toString(),
      timestamp: Date.now(),
      checks,
      overallStatus
    };
  }

  /**
   * Validate proposal deadline
   */
  private validateDeadline(endDate: string): SecurityCheck {
    const now = new Date();
    const deadline = new Date(endDate);
    
    if (deadline <= now) {
      return {
        name: 'Deadline Validation',
        status: 'fail',
        description: 'Proposal deadline has passed',
        details: `Deadline: ${endDate}, Current: ${now.toISOString()}`
      };
    }

    const daysUntilDeadline = Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysUntilDeadline < 1) {
      return {
        name: 'Deadline Validation',
        status: 'warning',
        description: 'Proposal deadline is very soon',
        details: `Only ${daysUntilDeadline} days remaining`
      };
    }

    return {
      name: 'Deadline Validation',
      status: 'pass',
      description: 'Proposal deadline is valid'
    };
  }

  /**
   * Validate proposal amount
   */
  private validateAmount(amount: string): SecurityCheck {
    const numericAmount = parseFloat(amount.replace(/[^\d.]/g, ''));
    
    if (numericAmount <= 0) {
      return {
        name: 'Amount Validation',
        status: 'fail',
        description: 'Proposal amount must be positive',
        details: `Amount: ${amount}`
      };
    }

    if (numericAmount > 100000) { // 100k XLM limit
      return {
        name: 'Amount Validation',
        status: 'warning',
        description: 'Proposal amount is very large',
        details: `Amount: ${amount} XLM`
      };
    }

    return {
      name: 'Amount Validation',
      status: 'pass',
      description: 'Proposal amount is valid'
    };
  }

  /**
   * Check vote integrity
   */
  private async checkVoteIntegrity(proposal: ContractProposal): Promise<SecurityCheck> {
    const uniqueVoters = new Set(proposal.voted_by).size;
    const totalVotes = proposal.total_votes;
    
    if (uniqueVoters !== totalVotes) {
      return {
        name: 'Vote Integrity',
        status: 'fail',
        description: 'Vote count mismatch detected',
        details: `Unique voters: ${uniqueVoters}, Total votes: ${totalVotes}`
      };
    }

    if (totalVotes > 1000) {
      return {
        name: 'Vote Integrity',
        status: 'warning',
        description: 'Unusually high vote count',
        details: `Total votes: ${totalVotes}`
      };
    }

    return {
      name: 'Vote Integrity',
      status: 'pass',
      description: 'Vote integrity verified'
    };
  }

  /**
   * Validate proposer
   */
  private validateProposer(proposer: string): SecurityCheck {
    // Check if proposer address is valid Stellar address format
    const stellarAddressRegex = /^G[A-Z0-9]{55}$/;
    
    if (!stellarAddressRegex.test(proposer)) {
      return {
        name: 'Proposer Validation',
        status: 'fail',
        description: 'Invalid proposer address format',
        details: `Address: ${proposer}`
      };
    }

    return {
      name: 'Proposer Validation',
      status: 'pass',
      description: 'Proposer address is valid'
    };
  }

  /**
   * Validate proposal content
   */
  private validateContent(title: string, description: string): SecurityCheck {
    if (title.length < 5 || title.length > 100) {
      return {
        name: 'Content Validation',
        status: 'fail',
        description: 'Title length must be between 5 and 100 characters',
        details: `Title length: ${title.length}`
      };
    }

    if (description.length < 20 || description.length > 1000) {
      return {
        name: 'Content Validation',
        status: 'fail',
        description: 'Description length must be between 20 and 1000 characters',
        details: `Description length: ${description.length}`
      };
    }

    // Check for suspicious content
    const suspiciousKeywords = ['spam', 'scam', 'fake', 'test'];
    const content = (title + ' ' + description).toLowerCase();
    
    for (const keyword of suspiciousKeywords) {
      if (content.includes(keyword)) {
        return {
          name: 'Content Validation',
          status: 'warning',
          description: 'Suspicious content detected',
          details: `Contains keyword: ${keyword}`
        };
      }
    }

    return {
      name: 'Content Validation',
      status: 'pass',
      description: 'Content validation passed'
    };
  }

  /**
   * Get vote integrity report
   */
  async getVoteIntegrityReport(proposalId: string): Promise<VoteIntegrity> {
    const proposal = await contractService.getProposal(parseInt(proposalId));
    
    if (!proposal) {
      throw new Error('Proposal not found');
    }

    const uniqueVoters = new Set(proposal.voted_by).size;
    const duplicateVotes = proposal.total_votes - uniqueVoters;
    const suspiciousActivity: string[] = [];

    // Check for suspicious voting patterns
    if (duplicateVotes > 0) {
      suspiciousActivity.push('Duplicate votes detected');
    }

    if (proposal.total_votes > 500) {
      suspiciousActivity.push('Unusually high vote count');
    }

    // Check for rapid voting (if we had timestamps)
    if (proposal.voted_by.length > 100) {
      suspiciousActivity.push('High voter participation');
    }

    return {
      proposalId,
      totalVotes: proposal.total_votes,
      uniqueVoters,
      duplicateVotes,
      suspiciousActivity
    };
  }

  /**
   * Get fund transparency report
   */
  async getFundTransparencyReport(): Promise<FundTransparency> {
    const totalFunds = await contractService.getTreasuryFunds();
    const proposals = await contractService.getAllProposals();
    
    const passedProposals = proposals.filter(p => p.status === 'passed');
    const allocatedFunds = passedProposals.reduce((sum, p) => {
      const amount = parseFloat(p.requested_amount.replace(/[^\d.]/g, ''));
      return sum + amount;
    }, 0);

    const availableFunds = parseFloat(totalFunds) - allocatedFunds;

    const allocationHistory: AllocationRecord[] = passedProposals.map(p => ({
      proposalId: p.id.toString(),
      amount: p.requested_amount,
      timestamp: Date.now(), // In real implementation, get from blockchain
      status: 'allocated'
    }));

    return {
      totalFunds,
      allocatedFunds: allocatedFunds.toString(),
      availableFunds: availableFunds.toString(),
      allocationHistory
    };
  }

  /**
   * Monitor for suspicious activity
   */
  async monitorSuspiciousActivity(): Promise<string[]> {
    const alerts: string[] = [];
    const proposals = await contractService.getAllProposals();

    // Check for rapid proposal creation
    const recentProposals = proposals.filter(p => {
      // In real implementation, check timestamps
      return p.status === 'active';
    });

    if (recentProposals.length > 10) {
      alerts.push('High number of active proposals detected');
    }

    // Check for large fund requests
    const largeProposals = proposals.filter(p => {
      const amount = parseFloat(p.requested_amount.replace(/[^\d.]/g, ''));
      return amount > 50000; // 50k XLM
    });

    if (largeProposals.length > 0) {
      alerts.push(`${largeProposals.length} large fund requests detected`);
    }

    return alerts;
  }
}

// Export singleton instance
export const securityService = new SecurityService();

