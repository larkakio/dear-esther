// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {CheckIn} from "../src/CheckIn.sol";

contract CheckInTest is Test {
    CheckIn public c;
    address alice = address(0xA11CE);

    function setUp() public {
        c = new CheckIn();
    }

    function test_checkIn_firstTime() public {
        vm.warp(100_000); // avoid day 0 edge cases
        vm.prank(alice);
        uint256 day = block.timestamp / 1 days;
        vm.expectEmit(true, true, true, true);
        emit CheckIn.CheckedIn(alice, day, 1);
        c.checkIn();
        assertEq(c.streak(alice), 1);
        assertEq(c.lastCheckInDay(alice), day);
    }

    function test_revert_msgValue() public {
        vm.warp(100_000);
        vm.deal(alice, 1 ether);
        vm.expectRevert(CheckIn.NoEthAccepted.selector);
        vm.prank(alice);
        c.checkIn{value: 1 wei}();
    }

    function test_revert_twiceSameDay() public {
        vm.warp(100_000);
        vm.startPrank(alice);
        c.checkIn();
        vm.expectRevert(CheckIn.AlreadyCheckedInToday.selector);
        c.checkIn();
        vm.stopPrank();
    }

    function test_streak_nextDay() public {
        vm.warp(100_000);
        vm.prank(alice);
        c.checkIn();
        uint256 day = block.timestamp / 1 days;
        vm.warp(block.timestamp + 1 days);
        vm.prank(alice);
        c.checkIn();
        assertEq(c.streak(alice), 2);
        assertEq(c.lastCheckInDay(alice), day + 1);
    }

    function test_streak_resets_after_gap() public {
        vm.warp(100_000);
        vm.prank(alice);
        c.checkIn();
        vm.warp(block.timestamp + 3 days);
        vm.prank(alice);
        c.checkIn();
        assertEq(c.streak(alice), 1);
    }
}
