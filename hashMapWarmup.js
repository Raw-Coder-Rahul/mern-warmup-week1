// 1. Contains Duplicate
function containsDuplicate(nums) {
    const set = new Set();
    for (let num of nums) {
        if(set.has(num)) {
            return true;
        }
        set.add(num);
    }
    return false;
}

// 2. Two Sum
function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const needed = target - nums[i];

        if (map.has(needed)) {
            return [map.get(needed), i];
        }
        map.set(nums[i], i);
    }
    return [];
}

console.log("1. Duplicate [1,2,3,1]:", containsDuplicate([1, 2, 3, 1]));
console.log("2. Duplicate [1,2,3,4]:", containsDuplicate([1, 2, 3, 4]));
console.log("3. Two Sum, 9:", twoSum([2, 7, 11, 15], 9));
console.log("4. Two Sum, 6:", twoSum([3, 2, 4], 6));