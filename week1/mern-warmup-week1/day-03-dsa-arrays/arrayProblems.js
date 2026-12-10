// 1. Best Time to Buy and Sell Stock
function maxProfit(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;

    for (let price of prices) {
        if (price < minPrice) {
            minPrice = price;
        }
        let profit = price - minPrice;
        
        if (profit > maxProfit) {
            maxProfit = profit;
        }
    }
    return maxProfit;
}

// 2. Move Zeroes
function moveZeroes(nums) {
    let insertPos = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== 0) {
            nums[insertPos] = nums[i];
            insertPos++;
        }
    }

    // Fill remaining positions with zero
    while (insertPos < nums.length) {
        nums[insertPos] = 0;
        insertPos++;
    }

    return nums;
}

// 3. Majority Element
function majorityElement(nums) {
    let candidate = null;
    let count = 0;

    for (let num of nums) {
        if (count === 0) {
            candidate = num;
        }

        if (num === candidate) {
            count++;
        } else {
            count--;
        }
    }
    return candidate;
}

console.log("1. Max Profit:", maxProfit([7, 1, 5, 3, 6, 4]));
console.log("2. Move Zeroes:", moveZeroes([0, 1, 0, 3, 12]));
console.log("3. Majority:", majorityElement([2, 2, 1, 1, 1, 2, 2]));