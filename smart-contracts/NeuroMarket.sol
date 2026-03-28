// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Counters.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

/**
 * @title NeuroMarket - Advanced Decentralized AI Model Marketplace
 * @dev Revolutionary self-improving AI marketplace with federated learning and DAO governance
 */
contract NeuroMarket is ERC721, Ownable, ReentrancyGuard, Pausable {
    using Counters for Counters.Counter;
    
    Counters.Counter private _modelIds;
    Counters.Counter private _proposalIds;
    
    // Platform constants
    uint256 public constant BASIS_POINTS = 10000;
    uint256 public constant MIN_REPUTATION = 100;
    uint256 public constant VOTING_PERIOD = 7 days;
    
    // Dynamic fee structure (0.5% - 5% based on performance)
    uint256 public minPlatformFee = 50;   // 0.5%
    uint256 public maxPlatformFee = 500;  // 5%
    
    // NEURO token for governance and rewards
    IERC20 public neuroToken;
    
    struct AIModel {
        uint256 id;
        address creator;
        string name;
        string description;
        string ipfsHash;
        string category;
        uint256 basePrice;
        uint256 currentPrice;      // Dynamic pricing based on performance
        uint256 totalUsage;
        uint256 totalRevenue;
        uint256 performanceScore;  // 0-10000 (0-100.00%)
        uint256 reputationStake;   // Creator's staked reputation
        bool isActive;
        bool isEvolutionary;       // Can the model self-improve?
        uint256 createdAt;
        uint256 lastUpdated;
        address[] contributors;    // Federated learning contributors
        mapping(address => uint256) contributorRewards;
    }
    
    struct ModelVersion {
        uint256 modelId;
        uint256 version;
        string ipfsHash;
        uint256 performanceImprovement;
        address contributor;
        uint256 timestamp;
        bool isActive;
    }
    
    struct Proposal {
        uint256 id;
        string description;
        address proposer;
        uint256 votesFor;
        uint256 votesAgainst;
        uint256 deadline;
        bool executed;
        ProposalType proposalType;
        bytes proposalData;
    }
    
    struct Usage {
        address user;
        uint256 modelId;
        uint256 timestamp;
        uint256 cost;
        uint256 performanceRating; // User feedback 1-5
        bytes32 resultHash;        // For verification
    }
    
    enum ProposalType {
        MODEL_VALIDATION,
        PLATFORM_UPGRADE,
        FEE_ADJUSTMENT,
        RESEARCHER_VERIFICATION,
        MODEL_REMOVAL
    }
    
    // Mappings
    mapping(uint256 => AIModel) public models;
    mapping(uint256 => ModelVersion[]) public modelVersions;
    mapping(uint256 => Proposal) public proposals;
    mapping(address => uint256[]) public userModels;
    mapping(uint256 => Usage[]) public modelUsage;
    mapping(address => uint256) public userCredits;
    mapping(address => uint256) public reputation;
    mapping(address => uint256) public stakedTokens;
    mapping(uint256 => mapping(address => bool)) public hasVoted;
    
    // Events
    event ModelListed(
        uint256 indexed modelId,
        address indexed creator,
        string name,
        uint256 basePrice,
        bool isEvolutionary
    );
    
    event ModelImproved(
        uint256 indexed modelId,
        uint256 version,
        address contributor,
        uint256 performanceImprovement
    );
    
    event ModelUsed(
        uint256 indexed modelId,
        address indexed user,
        uint256 cost,
        uint256 performanceRating
    );
    
    event ProposalCreated(
        uint256 indexed proposalId,
        address proposer,
        ProposalType proposalType
    );
    
    event ProposalExecuted(uint256 indexed proposalId, bool success);
    
    event ReputationUpdated(address indexed user, uint256 newReputation);
    
    event FederatedContribution(
        uint256 indexed modelId,
        address contributor,
        uint256 reward
    );
    
    constructor(address _neuroToken) ERC721("NeuroMarket AI Models", "NMAI") {
        neuroToken = IERC20(_neuroToken);
    }
    
    /**
     * @dev List a new AI model with advanced features
     */
    function listModel(
        string memory _name,
        string memory _description,
        string memory _ipfsHash,
        string memory _category,
        uint256 _basePrice,
        bool _isEvolutionary,
        uint256 _reputationStake
    ) external returns (uint256) {
        require(bytes(_name).length > 0, "Name cannot be empty");
        require(bytes(_ipfsHash).length > 0, "IPFS hash required");
        require(_basePrice > 0, "Price must be greater than 0");
        require(reputation[msg.sender] >= _reputationStake, "Insufficient reputation");
        
        _modelIds.increment();
        uint256 newModelId = _modelIds.current();
        
        AIModel storage newModel = models[newModelId];
        newModel.id = newModelId;
        newModel.creator = msg.sender;
        newModel.name = _name;
        newModel.description = _description;
        newModel.ipfsHash = _ipfsHash;
        newModel.category = _category;
        newModel.basePrice = _basePrice;
        newModel.currentPrice = _basePrice;
        newModel.totalUsage = 0;
        newModel.totalRevenue = 0;
        newModel.performanceScore = 5000; // Start at 50%
        newModel.reputationStake = _reputationStake;
        newModel.isActive = true;
        newModel.isEvolutionary = _isEvolutionary;
        newModel.createdAt = block.timestamp;
        newModel.lastUpdated = block.timestamp;
        
        // Stake reputation
        reputation[msg.sender] -= _reputationStake;
        
        userModels[msg.sender].push(newModelId);
        _safeMint(msg.sender, newModelId);
        
        emit ModelListed(newModelId, msg.sender, _name, _basePrice, _isEvolutionary);
        return newModelId;
    }
    
    /**
     * @dev Contribute to federated learning and model improvement
     */
    function contributeToModel(
        uint256 _modelId,
        string memory _newIpfsHash,
        uint256 _performanceImprovement
    ) external {
        require(_exists(_modelId), "Model does not exist");
        AIModel storage model = models[_modelId];
        require(model.isEvolutionary, "Model is not evolutionary");
        require(model.isActive, "Model is not active");
        require(_performanceImprovement > 0, "Must show improvement");
        
        // Create new version
        ModelVersion memory newVersion = ModelVersion({
            modelId: _modelId,
            version: modelVersions[_modelId].length + 1,
            ipfsHash: _newIpfsHash,
            performanceImprovement: _performanceImprovement,
            contributor: msg.sender,
            timestamp: block.timestamp,
            isActive: false // Needs validation
        });
        
        modelVersions[_modelId].push(newVersion);
        
        // Add contributor if not already present
        bool isNewContributor = true;
        for (uint i = 0; i < model.contributors.length; i++) {
            if (model.contributors[i] == msg.sender) {
                isNewContributor = false;
                break;
            }
        }
        if (isNewContributor) {
            model.contributors.push(msg.sender);
        }
        
        emit ModelImproved(_modelId, newVersion.version, msg.sender, _performanceImprovement);
    }
    
    /**
     * @dev Use AI model with dynamic pricing and feedback
     */
    function useModel(uint256 _modelId, uint256 _performanceRating) 
        external 
        payable 
        nonReentrant 
        whenNotPaused 
    {
        require(_exists(_modelId), "Model does not exist");
        require(_performanceRating >= 1 && _performanceRating <= 5, "Invalid rating");
        
        AIModel storage model = models[_modelId];
        require(model.isActive, "Model is not active");
        require(msg.value >= model.currentPrice, "Insufficient payment");
        
        // Calculate dynamic platform fee based on performance
        uint256 platformFee = calculateDynamicFee(model.performanceScore);
        uint256 feeAmount = (msg.value * platformFee) / BASIS_POINTS;
        uint256 creatorRevenue = msg.value - feeAmount;
        
        // Distribute revenue to creator and contributors
        uint256 contributorShare = (creatorRevenue * 10) / 100; // 10% to contributors
        uint256 finalCreatorRevenue = creatorRevenue - contributorShare;
        
        // Update model stats
        model.totalUsage++;
        model.totalRevenue += finalCreatorRevenue;
        model.lastUpdated = block.timestamp;
        
        // Update performance score based on user feedback
        updatePerformanceScore(_modelId, _performanceRating);
        
        // Record usage
        modelUsage[_modelId].push(Usage({
            user: msg.sender,
            modelId: _modelId,
            timestamp: block.timestamp,
            cost: msg.value,
            performanceRating: _performanceRating,
            resultHash: keccak256(abi.encodePacked(msg.sender, _modelId, block.timestamp))
        }));
        
        // Distribute contributor rewards
        if (model.contributors.length > 0) {
            uint256 rewardPerContributor = contributorShare / model.contributors.length;
            for (uint i = 0; i < model.contributors.length; i++) {
                model.contributorRewards[model.contributors[i]] += rewardPerContributor;
                emit FederatedContribution(_modelId, model.contributors[i], rewardPerContributor);
            }
        }
        
        // Update dynamic pricing
        updateDynamicPricing(_modelId);
        
        emit ModelUsed(_modelId, msg.sender, msg.value, _performanceRating);
    }
    
    /**
     * @dev Calculate dynamic platform fee based on model performance
     */
    function calculateDynamicFee(uint256 _performanceScore) internal view returns (uint256) {
        // Better performance = lower fees
        // Performance score: 0-10000 (0-100%)
        // Fee range: 5% (poor) to 0.5% (excellent)
        if (_performanceScore >= 9000) return minPlatformFee;      // 0.5% for 90%+ performance
        if (_performanceScore >= 8000) return minPlatformFee * 2;  // 1% for 80%+ performance
        if (_performanceScore >= 7000) return minPlatformFee * 3;  // 1.5% for 70%+ performance
        if (_performanceScore >= 6000) return minPlatformFee * 4;  // 2% for 60%+ performance
        return maxPlatformFee; // 5% for <60% performance
    }
    
    /**
     * @dev Update model performance score based on user feedback
     */
    function updatePerformanceScore(uint256 _modelId, uint256 _rating) internal {
        AIModel storage model = models[_modelId];
        
        // Convert rating (1-5) to score (0-10000)
        uint256 ratingScore = (_rating - 1) * 2500; // 1->0, 2->2500, 3->5000, 4->7500, 5->10000
        
        // Weighted average with existing score (90% old, 10% new)
        model.performanceScore = (model.performanceScore * 90 + ratingScore * 10) / 100;
    }
    
    /**
     * @dev Update dynamic pricing based on demand and performance
     */
    function updateDynamicPricing(uint256 _modelId) internal {
        AIModel storage model = models[_modelId];
        
        // Increase price if high performance and usage
        if (model.performanceScore > 8000 && model.totalUsage > 100) {
            model.currentPrice = (model.basePrice * 120) / 100; // +20%
        } else if (model.performanceScore > 7000 && model.totalUsage > 50) {
            model.currentPrice = (model.basePrice * 110) / 100; // +10%
        } else if (model.performanceScore < 5000) {
            model.currentPrice = (model.basePrice * 80) / 100;  // -20%
        } else {
            model.currentPrice = model.basePrice; // Reset to base
        }
    }
    
    /**
     * @dev DAO Governance: Submit proposal
     */
    function submitProposal(
        string memory _description,
        ProposalType _proposalType,
        bytes memory _proposalData
    ) external returns (uint256) {
        require(reputation[msg.sender] >= MIN_REPUTATION, "Insufficient reputation");
        
        _proposalIds.increment();
        uint256 proposalId = _proposalIds.current();
        
        proposals[proposalId] = Proposal({
            id: proposalId,
            description: _description,
            proposer: msg.sender,
            votesFor: 0,
            votesAgainst: 0,
            deadline: block.timestamp + VOTING_PERIOD,
            executed: false,
            proposalType: _proposalType,
            proposalData: _proposalData
        });
        
        emit ProposalCreated(proposalId, msg.sender, _proposalType);
        return proposalId;
    }
    
    /**
     * @dev DAO Governance: Vote on proposal
     */
    function vote(uint256 _proposalId, bool _support) external {
        require(_exists(_proposalId), "Proposal does not exist");
        require(!hasVoted[_proposalId][msg.sender], "Already voted");
        require(block.timestamp <= proposals[_proposalId].deadline, "Voting ended");
        require(reputation[msg.sender] > 0, "No voting power");
        
        Proposal storage proposal = proposals[_proposalId];
        uint256 votingPower = reputation[msg.sender];
        
        if (_support) {
            proposal.votesFor += votingPower;
        } else {
            proposal.votesAgainst += votingPower;
        }
        
        hasVoted[_proposalId][msg.sender] = true;
    }
    
    /**
     * @dev Withdraw contributor rewards
     */
    function withdrawContributorRewards(uint256 _modelId) external nonReentrant {
        AIModel storage model = models[_modelId];
        uint256 reward = model.contributorRewards[msg.sender];
        require(reward > 0, "No rewards to withdraw");
        
        model.contributorRewards[msg.sender] = 0;
        
        (bool success, ) = payable(msg.sender).call{value: reward}("");
        require(success, "Transfer failed");
    }
    
    /**
     * @dev Emergency pause (owner only)
     */
    function pause() external onlyOwner {
        _pause();
    }
    
    function unpause() external onlyOwner {
        _unpause();
    }
    
    /**
     * @dev Get model with all details
     */
    function getModelDetails(uint256 _modelId) 
        external 
        view 
        returns (
            AIModel memory model,
            ModelVersion[] memory versions,
            Usage[] memory usage
        ) 
    {
        require(_exists(_modelId), "Model does not exist");
        return (models[_modelId], modelVersions[_modelId], modelUsage[_modelId]);
    }
    
    /**
     * @dev Get platform statistics
     */
    function getPlatformStats() 
        external 
        view 
        returns (
            uint256 totalModels,
            uint256 totalUsage,
            uint256 totalRevenue,
            uint256 activeModels
        ) 
    {
        totalModels = _modelIds.current();
        
        for (uint256 i = 1; i <= totalModels; i++) {
            if (_exists(i)) {
                totalUsage += models[i].totalUsage;
                totalRevenue += models[i].totalRevenue;
                if (models[i].isActive) {
                    activeModels++;
                }
            }
        }
    }
}