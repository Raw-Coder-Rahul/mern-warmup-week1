// 1. Valid Anagram
function isAnagram(s, t) {
    // length
    if (s.length !== t.length) {
        return false;
    }

    const frequency = {};

    // count s
    for (let char of s) {
        frequency[char] = (frequency[char] || 0) + 1;
    }

    // Decrease count t
    for (let char of t) {
        if(!frequency[char]) {
            return false;
        }
        frequency[char]--;
    }
    return true;
}

// 2. First Unique Character in a String
function firstUniqChar(s) {
    const frequency = {};

    // count character frequency
    for (let char of s) {
        frequency[char] = (frequency[char] || 0) + 1; 
    }

    // Find first unique character
    for (let i = 0; i < s.length; i++) {
        if (frequency[s[i]] === 1) {
            return i;
        }
    }
    return -1;
}

// 3. Longest Substring Without Repeating Characters
function lengthOfLongestSubstring(s) {
    const seen = new Set();

    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {
        // Remove Duplicate
        while (seen.has(s[right])) {
            seen.delete(s[left]);
            left++;
        }

        seen.add(s[right]);

        maxLength = Math.max(maxLength, right - left + 1);
    }
    return maxLength;
}

console.log("1. Anagram ('anagram', 'nagaram'):", isAnagram("anagram", "nagaram"));
console.log("2. First Unique ('leetcode'):", firstUniqChar("leetcode"));
console.log("3. Longest Substring ('abcabcbb'):", lengthOfLongestSubstring("abcabcbb"));