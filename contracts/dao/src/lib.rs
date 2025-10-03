#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, Map, String, Vec, Symbol};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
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

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum ProposalStatus {
    Active,
    Passed,
    Rejected,
    Pending,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum UserRole {
    Committee,
    Student,
    Observer,
}

#[contract]
pub struct DaoContract;

#[contractimpl]
impl DaoContract {
    /// Initialize the DAO contract
    pub fn initialize(env: &Env, admin: Address) {
        env.storage().instance().set(&Symbol::new(env, "admin"), &admin);
        env.storage().instance().set(&Symbol::new(env, "treasury_funds"), &0i128);
        env.storage().instance().set(&Symbol::new(env, "proposal_count"), &0u32);
    }

    /// Set user role
    pub fn set_user_role(env: &Env, user: Address, role: UserRole) {
        env.storage().instance().set(&Symbol::new(env, "role"), &(user, role));
    }

    /// Get user role
    pub fn get_user_role(env: &Env, user: Address) -> Option<UserRole> {
        env.storage().instance().get(&Symbol::new(env, "role"))
    }

    /// Create a new proposal (only committee members)
    pub fn create_proposal(
        env: &Env,
        proposer: Address,
        title: String,
        description: String,
        requested_amount: i128,
        end_date: u64,
    ) -> u32 {
        // Check if user is committee member
        let role = Self::get_user_role(env, proposer.clone());
        if role != Some(UserRole::Committee) {
            panic!("Only committee members can create proposals");
        }

        let proposal_count: u32 = env.storage().instance().get(&Symbol::new(env, "proposal_count")).unwrap_or(0);
        let new_id = proposal_count + 1;

        let proposal = Proposal {
            id: new_id,
            title,
            description,
            requested_amount,
            votes_for: 0,
            votes_against: 0,
            total_votes: 0,
            end_date,
            status: ProposalStatus::Active,
            proposer: proposer.clone(),
            voted_by: Vec::new(env),
        };

        env.storage().instance().set(&Symbol::new(env, "proposal"), &(new_id, proposal));
        env.storage().instance().set(&Symbol::new(env, "proposal_count"), &new_id);

        new_id
    }

    /// Vote on a proposal
    pub fn vote(env: &Env, voter: Address, proposal_id: u32, vote_for: bool) -> bool {
        let role = Self::get_user_role(env, voter.clone());
        if role == Some(UserRole::Observer) {
            panic!("Observers cannot vote");
        }

        let mut proposal: Proposal = env.storage().instance().get(&Symbol::new(env, "proposal")).unwrap();
        
        // Check if proposal is still active
        if proposal.status != ProposalStatus::Active {
            panic!("Proposal is not active");
        }

        // Check if voting period has ended
        if env.ledger().timestamp() > proposal.end_date {
            panic!("Voting period has ended");
        }

        // Role-based voting rules
        match role {
            Some(UserRole::Student) => {
                // Students can only vote once
                if proposal.voted_by.contains(&voter) {
                    return false;
                }
                proposal.voted_by.push_back(voter.clone());
            },
            Some(UserRole::Committee) => {
                // Committee members can vote multiple times (for testing)
                // Don't add to voted_by list for committee members
            },
            _ => panic!("Invalid user role for voting"),
        }

        // Add vote
        proposal.total_votes += 1;
        
        if vote_for {
            proposal.votes_for += 1;
        } else {
            proposal.votes_against += 1;
        }

        env.storage().instance().set(&Symbol::new(env, "proposal"), &(proposal_id, proposal));
        true
    }

    /// Get proposal details
    pub fn get_proposal(env: &Env, proposal_id: u32) -> Option<Proposal> {
        env.storage().instance().get(&Symbol::new(env, "proposal"))
    }

    /// Get all proposals
    pub fn get_all_proposals(env: &Env) -> Vec<Proposal> {
        let proposal_count: u32 = env.storage().instance().get(&Symbol::new(env, "proposal_count")).unwrap_or(0);
        let mut proposals = Vec::new(env);
        
        for i in 1..=proposal_count {
            if let Some(proposal) = Self::get_proposal(env, i) {
                proposals.push_back(proposal);
            }
        }
        
        proposals
    }

    /// Execute proposal (allocate funds if passed)
    pub fn execute_proposal(env: &Env, proposal_id: u32) -> bool {
        let mut proposal: Proposal = env.storage().instance().get(&Symbol::new(env, "proposal")).unwrap();
        
        if proposal.status != ProposalStatus::Active {
            return false;
        }

        if env.ledger().timestamp() <= proposal.end_date {
            return false;
        }

        // Check if proposal passed (simple majority)
        if proposal.votes_for > proposal.votes_against {
            proposal.status = ProposalStatus::Passed;
            // Allocate funds
            let treasury_funds: i128 = env.storage().instance().get(&Symbol::new(env, "treasury_funds")).unwrap_or(0);
            if treasury_funds >= proposal.requested_amount {
                env.storage().instance().set(&Symbol::new(env, "treasury_funds"), &(treasury_funds - proposal.requested_amount));
            }
        } else {
            proposal.status = ProposalStatus::Rejected;
        }

        env.storage().instance().set(&Symbol::new(env, "proposal"), &(proposal_id, proposal));
        true
    }

    /// Get treasury funds
    pub fn get_treasury_funds(env: &Env) -> i128 {
        env.storage().instance().get(&Symbol::new(env, "treasury_funds")).unwrap_or(0)
    }

    /// Add funds to treasury (admin only)
    pub fn add_treasury_funds(env: &Env, admin: Address, amount: i128) {
        let stored_admin: Address = env.storage().instance().get(&Symbol::new(env, "admin")).unwrap();
        if admin != stored_admin {
            panic!("Only admin can add funds");
        }
        
        let current_funds: i128 = env.storage().instance().get(&Symbol::new(env, "treasury_funds")).unwrap_or(0);
        env.storage().instance().set(&Symbol::new(env, "treasury_funds"), &(current_funds + amount));
    }
}
