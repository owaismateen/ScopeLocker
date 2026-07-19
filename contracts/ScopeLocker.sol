pragma solidity ^0.8.20;

contract ScopeLocker {
    event BriefLocked(address indexed locker, bytes32 briefHash, uint256 timestamp);

    mapping(bytes32 => uint256) public lockedBriefs;

    function lockBrief(bytes32 briefHash) external {
        require(lockedBriefs[briefHash] == 0, "Already locked");
        lockedBriefs[briefHash] = block.timestamp;
        emit BriefLocked(msg.sender, briefHash, block.timestamp);
    }

    function isLocked(bytes32 briefHash) external view returns (bool) {
        return lockedBriefs[briefHash] != 0;
    }
}
