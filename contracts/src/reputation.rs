//! VoiceForge Reputation Contract
//! Stellar Soroban smart contract for on-chain creator reputation and badges
//!
//! Records verified achievements immutably on Stellar blockchain.
//! Each reputation action is tied to a creator's Stellar address.

#![no_std]
use soroban_sdk::{
    contract, contractimpl, contracttype, symbol_short,
    Address, Env, Map, Symbol, Vec, String,
};

// ─── Data Types ──────────────────────────────────────────────────────────────

#[contracttype]
#[derive(Clone)]
pub struct ReputationRecord {
    pub creator: Address,
    pub action: Symbol,
    pub points: i64,
    pub timestamp: u64,
}

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    TotalPoints(Address),
    Records(Address),
    Badges(Address),
    Admin,
}

// Badge types mirroring the DB enum
const BADGE_FIRST_SUBMISSION: Symbol    = symbol_short!("FIRST_SUB");
const BADGE_FEATURED: Symbol            = symbol_short!("FEATURED");
const BADGE_FUNDED: Symbol              = symbol_short!("FUNDED");
const BADGE_MENTOR_STAR: Symbol         = symbol_short!("MENTOR");
const BADGE_DEV_CONTRIBUTOR: Symbol     = symbol_short!("DEV_CON");

// ─── Contract ────────────────────────────────────────────────────────────────

#[contract]
pub struct ReputationContract;

#[contractimpl]
impl ReputationContract {

    /// Initialize the contract with an admin address
    pub fn initialize(env: Env, admin: Address) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("Already initialized");
        }
        env.storage().instance().set(&DataKey::Admin, &admin);
    }

    /// Record a reputation action for a creator
    /// Can only be called by the admin (VoiceForge backend)
    pub fn record_action(
        env: Env,
        creator: Address,
        action: Symbol,
        points: i64,
    ) {
        let admin: Address = env.storage().instance()
            .get(&DataKey::Admin)
            .unwrap();
        admin.require_auth();

        // Update total points
        let current: i64 = env.storage().persistent()
            .get(&DataKey::TotalPoints(creator.clone()))
            .unwrap_or(0);
        env.storage().persistent()
            .set(&DataKey::TotalPoints(creator.clone()), &(current + points));

        // Append record
        let mut records: Vec<ReputationRecord> = env.storage().persistent()
            .get(&DataKey::Records(creator.clone()))
            .unwrap_or(Vec::new(&env));

        records.push_back(ReputationRecord {
            creator: creator.clone(),
            action,
            points,
            timestamp: env.ledger().timestamp(),
        });

        env.storage().persistent()
            .set(&DataKey::Records(creator.clone()), &records);

        // Auto-award badges based on actions
        Self::check_and_award_badges(&env, &creator, action, current + points);
    }

    /// Get total reputation points for a creator
    pub fn get_points(env: Env, creator: Address) -> i64 {
        env.storage().persistent()
            .get(&DataKey::TotalPoints(creator))
            .unwrap_or(0)
    }

    /// Get all records for a creator
    pub fn get_records(env: Env, creator: Address) -> Vec<ReputationRecord> {
        env.storage().persistent()
            .get(&DataKey::Records(creator))
            .unwrap_or(Vec::new(&env))
    }

    /// Get badges earned by a creator
    pub fn get_badges(env: Env, creator: Address) -> Vec<Symbol> {
        env.storage().persistent()
            .get(&DataKey::Badges(creator))
            .unwrap_or(Vec::new(&env))
    }

    // ─── Internal ────────────────────────────────────────────────────────────

    fn check_and_award_badges(env: &Env, creator: &Address, action: Symbol, total: i64) {
        let mut badges: Vec<Symbol> = env.storage().persistent()
            .get(&DataKey::Badges(creator.clone()))
            .unwrap_or(Vec::new(env));

        let action_str = action.clone();

        // Award badge for first submission
        if action_str == symbol_short!("SUBMIT") {
            if !badges.contains(BADGE_FIRST_SUBMISSION) {
                badges.push_back(BADGE_FIRST_SUBMISSION);
            }
        }

        // Award badge for being featured
        if action_str == symbol_short!("FEATURED") {
            if !badges.contains(BADGE_FEATURED) {
                badges.push_back(BADGE_FEATURED);
            }
        }

        // Award badge when funded
        if action_str == symbol_short!("FUNDED") {
            if !badges.contains(BADGE_FUNDED) {
                badges.push_back(BADGE_FUNDED);
            }
        }

        // Developer contributor
        if action_str == symbol_short!("PR_MERGED") {
            if !badges.contains(BADGE_DEV_CONTRIBUTOR) {
                badges.push_back(BADGE_DEV_CONTRIBUTOR);
            }
        }

        env.storage().persistent()
            .set(&DataKey::Badges(creator.clone()), &badges);
    }
}

// ─── Tests ───────────────────────────────────────────────────────────────────

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::{testutils::Address as _, Env, symbol_short};

    #[test]
    fn test_record_and_get_points() {
        let env = Env::default();
        env.mock_all_auths();

        let contract_id = env.register_contract(None, ReputationContract);
        let client = ReputationContractClient::new(&env, &contract_id);

        let admin = Address::generate(&env);
        let creator = Address::generate(&env);

        client.initialize(&admin);
        client.record_action(&creator, &symbol_short!("SUBMIT"), &50);
        client.record_action(&creator, &symbol_short!("FEATURED"), &100);

        assert_eq!(client.get_points(&creator), 150);
    }

    #[test]
    fn test_badges_awarded() {
        let env = Env::default();
        env.mock_all_auths();

        let contract_id = env.register_contract(None, ReputationContract);
        let client = ReputationContractClient::new(&env, &contract_id);

        let admin = Address::generate(&env);
        let creator = Address::generate(&env);

        client.initialize(&admin);
        client.record_action(&creator, &symbol_short!("SUBMIT"), &50);

        let badges = client.get_badges(&creator);
        assert!(badges.contains(symbol_short!("FIRST_SUB")));
    }
}
