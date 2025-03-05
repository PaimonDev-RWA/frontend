// SPDX-License-Identifier: MIT
pragma solidity 0.8.25;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {Subscription} from "./Subscription.sol";
import {Redemption} from "./Redemption.sol";
import {RWAToken} from "./RWAToken.sol";

contract RWAManager is Ownable, ReentrancyGuard {
    error InvalidRwaTokenAddress();
    error InvalidUSDCAddress();
    error InvalidFeeReceiver();
    error InvalidAmount();
    error InsufficientUSDCBalance();
    error USDCTransferFailed();
    error AccountBlacklisted();
    error InvalidPeriod();
    error SubscriptionNotActive();
    error NotClaimable();
    error NoUSDCBalance();
    error NoRWABalance();
    error ExchangeRateNotSet();
    error InsufficientUSDCInContract();
    error SubscriptionContractAlreadyExists();
    error RedemptionContractAlreadyExists();

    mapping(uint256 => address) public subscriptionContracts;
    mapping(uint256 => address) public redemptionContracts;
    mapping(address => bool) public blacklistedAddresses;

    ERC20 public immutable USDC;
    RWAToken public immutable RWA_TOKEN;
    uint8 public immutable USDC_DECIMALS;
    address public feeReceiver;

    event SubscriptionContractCreated(uint256 period, address contractAddress);
    event RedemptionContractCreated(uint256 period, address contractAddress);
    event USDCWithdrawn(uint256 amount);
    event RWATokenClaimed(address user, uint256 period, uint256 amount);
    event RedemptionRequested(address user, uint256 period, uint256 amount);
    event RedeemCanceled(address user, uint256 period, uint256 amount);
    event USDCClaimed(address user, uint256 period, uint256 amount);
    event RefundRWA(address user, uint256 amount);
    event FeeReceiverUpdated(address oldFeeReceiver, address newFeeReceiver);
    event SetBlacklist(address account, bool flag);

    constructor(address rwaToken, address usdc) Ownable(msg.sender) {
        if (rwaToken == address(0)) revert InvalidRwaTokenAddress();
        if (usdc == address(0)) revert InvalidUSDCAddress();
        RWA_TOKEN = RWAToken(rwaToken);
        USDC = ERC20(usdc);
        USDC_DECIMALS = ERC20(usdc).decimals();
        feeReceiver = msg.sender;
    }

    // ========== Owner ==========

    function setFeeReceiver(address _feeReceiver) external onlyOwner {
        if (_feeReceiver == address(0)) revert InvalidFeeReceiver();
        address oldFeeReceiver = feeReceiver;
        feeReceiver = _feeReceiver;
        emit FeeReceiverUpdated(oldFeeReceiver, _feeReceiver);
    }

    function setBlacklist(address account, bool flag) external onlyOwner {
        blacklistedAddresses[account] = flag;
        emit SetBlacklist(account, flag);
    }

    function createSubscriptionContract(uint256 period, uint256 startTime, uint256 endTime, uint256 totalCap, uint256 userCap) external onlyOwner returns (address) {
        if (subscriptionContracts[period] != address(0)) revert SubscriptionContractAlreadyExists();
        Subscription subscription = new Subscription(startTime, endTime, totalCap, userCap, owner(), address(this));
        subscriptionContracts[period] = address(subscription);
        emit SubscriptionContractCreated(period, address(subscription));
        return address(subscription);
    }

    function createRedemptionContract(uint256 period, uint256 startTime, uint256 endTime, uint256 totalCap, uint256 userCap) external onlyOwner returns (address) {
        if (redemptionContracts[period] != address(0)) revert RedemptionContractAlreadyExists();
        Redemption redemption = new Redemption(startTime, endTime, totalCap, userCap, owner(), address(this));
        redemptionContracts[period] = address(redemption);
        emit RedemptionContractCreated(period, address(redemption));
        return address(redemption);
    }

    // Paimon team withdraw USDC, use it for off-chain investment.
    function withdrawUSDC(uint256 amount) external onlyOwner {
        if (amount == 0) revert InvalidAmount();
        if (USDC.balanceOf(address(this)) < amount) revert InsufficientUSDCBalance();
        
        bool success = USDC.transfer(feeReceiver, amount);
        if (!success) revert USDCTransferFailed();
        
        emit USDCWithdrawn(amount);
    }

    // ========== User ==========

    function subscribe(uint256 period, uint256 amount) external nonReentrant {
        if (blacklistedAddresses[msg.sender]) revert AccountBlacklisted();
        if (subscriptionContracts[period] == address(0)) revert InvalidPeriod();
        if (amount == 0) revert InvalidAmount();
        
        Subscription subscription = Subscription(subscriptionContracts[period]);
        if (!subscription.isActive()) revert SubscriptionNotActive();
        
        // Transfer USDC from user to this contract
        bool success = USDC.transferFrom(msg.sender, address(this), amount);
        if (!success) revert USDCTransferFailed();
        
        // Update user's USDC balance in subscription contract by adding new amount
        subscription.addUserUSDCBalance(msg.sender, amount);
    }

    function cancelSubscription(uint256 period) external nonReentrant {
        if (subscriptionContracts[period] == address(0)) revert InvalidPeriod();
        
        Subscription subscription = Subscription(subscriptionContracts[period]);
        if (!subscription.isActive()) revert SubscriptionNotActive();
        
        uint256 amount = subscription.userUSDCBalance(msg.sender);
        if (amount == 0) revert NoUSDCBalance();
        
        // Reset user's USDC balance in subscription contract
        subscription.resetUserUSDCBalance(msg.sender);
        
        // Return USDC to user
        bool success = USDC.transfer(msg.sender, amount);
        if (!success) revert USDCTransferFailed();
    }

    function claimRWAToken(uint256 period) external {
        if (subscriptionContracts[period] == address(0)) revert InvalidPeriod();
        Subscription subscription = Subscription(subscriptionContracts[period]);
        if (!subscription.claimable()) revert NotClaimable();
        uint256 usdcAmount = subscription.userUSDCBalance(msg.sender);
        if (usdcAmount == 0) revert NoUSDCBalance();
        if (block.timestamp > subscription.reserveClaimTime()) revert NotClaimable();
        usdcAmount = usdcAmount * 98 / 100; // only 98% of RWAToken can be claimed
        
        uint256 rate = subscription.rate();
        if (rate == 0) revert ExchangeRateNotSet();
        uint256 rwaAmount = _convertUSDCToRWA(usdcAmount, rate);
        
        subscription.claim(msg.sender);
        RWA_TOKEN.mintByManager(msg.sender, rwaAmount);
        emit RWATokenClaimed(msg.sender, period, rwaAmount);
    }

    function claimReserveRWAToken(uint256 period) external {
        if (subscriptionContracts[period] == address(0)) revert InvalidPeriod();
        Subscription subscription = Subscription(subscriptionContracts[period]);
        if (!subscription.claimable()) revert NotClaimable();
        uint256 usdcAmount = subscription.userUSDCBalance(msg.sender);
        if (usdcAmount == 0) revert NoUSDCBalance();
        if (block.timestamp <= subscription.reserveClaimTime()) revert NotClaimable();
        
        uint256 rate = subscription.rate();
        if (rate == 0) revert ExchangeRateNotSet();
        uint256 rwaAmount = _convertUSDCToRWA(usdcAmount, rate);
        
        subscription.resetUserUSDCBalance(msg.sender);
        RWA_TOKEN.mintByManager(msg.sender, rwaAmount);
        emit RWATokenClaimed(msg.sender, period, rwaAmount);
    }

    function redeem(uint256 period, uint256 amount) external nonReentrant {
        if (redemptionContracts[period] == address(0)) revert InvalidPeriod();
        if (amount == 0) revert InvalidAmount();
        
        Redemption redemption = Redemption(redemptionContracts[period]);
        if (!redemption.isActive()) revert SubscriptionNotActive();
        
        redemption.addUserRWABalance(msg.sender, amount);
        RWA_TOKEN.burnByManager(msg.sender, amount);
        emit RedemptionRequested(msg.sender, period, amount);
    }

    function cancelRedeem(uint256 period) external nonReentrant {
        if (redemptionContracts[period] == address(0)) revert InvalidPeriod();
        
        Redemption redemption = Redemption(redemptionContracts[period]);
        if (!redemption.isActive()) revert SubscriptionNotActive();
        
        uint256 amount = redemption.userRWABalance(msg.sender);
        if (amount == 0) revert NoRWABalance();
        
        // Reset user's RWA balance in redemption contract
        redemption.resetUserRWABalance(msg.sender);
        
        // Return RWA to user
        RWA_TOKEN.mintByManager(msg.sender, amount);
        emit RedeemCanceled(msg.sender, period, amount);
    }

    function claimUSDC(uint256 period) external nonReentrant {
        if (redemptionContracts[period] == address(0)) revert InvalidPeriod();
        Redemption redemption = Redemption(redemptionContracts[period]);
        if (!redemption.claimable()) revert NotClaimable();
        uint256 rwaAmount = redemption.userRWABalance(msg.sender);
        if (rwaAmount == 0) revert NoRWABalance();

        uint256 claimRatio = redemption.claimRatio();
        uint256 redeemableAmount = rwaAmount * claimRatio / 1e6;
        uint256 refundAmount = rwaAmount - redeemableAmount;
        
        uint256 rate = redemption.rate();
        if (rate == 0) revert ExchangeRateNotSet();
        uint256 usdcAmount = _convertRWAToUSDC(redeemableAmount, rate);
        if (USDC.balanceOf(address(this)) < usdcAmount) revert InsufficientUSDCInContract();
        
        redemption.resetUserRWABalance(msg.sender);
        bool success = USDC.transfer(msg.sender, usdcAmount);
        if (!success) revert USDCTransferFailed();
        emit USDCClaimed(msg.sender, period, usdcAmount);

        RWA_TOKEN.mintByManager(msg.sender, refundAmount);
        emit RefundRWA(msg.sender, refundAmount);
    }

    function _convertUSDCToRWA(uint256 usdcAmount, uint256 rate) internal view returns (uint256) {
        // Scale USDC amount to 18 decimals to match RWA's decimal precision.
        uint256 scaledUSDCAmount = usdcAmount * 10 ** (18 - USDC_DECIMALS);

        // Apply the exchange rate (rate is in 18 decimals, where 1e18 = 100%).
        return (scaledUSDCAmount * 1e18) / rate;
    }

    function _convertRWAToUSDC(uint256 rwaAmount, uint256 rate) internal view returns (uint256) {
        // Convert RWA (18 decimals) to USDC (scaled to 18 decimals) using the rate (18 decimals).
        // Formula: (rwaAmount * rate) / 10^18
        uint256 usdcAmountScaled = (rwaAmount * rate) / 1e18;

        // Convert the result to USDC's native decimals.
        return usdcAmountScaled / (10 ** (18 - USDC_DECIMALS));
    }
}