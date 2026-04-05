// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @notice Daily check-in on Base. No ETH accepted (gas-only).
contract CheckIn {
    /// @dev UTC day index: block.timestamp / 86400
    mapping(address => uint256) public lastCheckInDay;
    mapping(address => uint256) public streak;

    event CheckedIn(address indexed user, uint256 indexed day, uint256 streak);

    error NoEthAccepted();
    error AlreadyCheckedInToday();

    function checkIn() external payable {
        if (msg.value != 0) revert NoEthAccepted();

        uint256 today = block.timestamp / 1 days;
        uint256 last = lastCheckInDay[msg.sender];
        // last == 0 means never checked; do not treat as "same day"
        if (last != 0 && last == today) revert AlreadyCheckedInToday();

        uint256 newStreak;
        if (last == 0) {
            newStreak = 1;
        } else if (last == today - 1) {
            newStreak = streak[msg.sender] + 1;
        } else {
            newStreak = 1;
        }

        streak[msg.sender] = newStreak;
        lastCheckInDay[msg.sender] = today;

        emit CheckedIn(msg.sender, today, newStreak);
    }
}
