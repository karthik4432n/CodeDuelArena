module.exports = [
  // ================= EASY (5) =================
  {
    title: "Two Sum",
    description: `Given an array of integers \`nums\` and an integer \`target\`, return *indices of the two numbers such that they add up to \`target\`*.

You may assume that each input would have ***exactly* one solution**, and you may not use the *same* element twice.

You can return the answer in any order.`,
    difficulty: "Easy",
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists."
    ],
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]", explanation: "Because nums[1] + nums[2] == 6, we return [1, 2]." }
    ],
    testCases: [
      { input: "[2,7,11,15]\n9", output: "[0,1]", isPublic: true },
      { input: "[3,2,4]\n6", output: "[1,2]", isPublic: true },
      { input: "[3,3]\n6", output: "[0,1]", isPublic: false },
      { input: "[1,5,9,12,15]\n21", output: "[2,3]", isPublic: false },
      { input: "[-3,4,3,90]\n0", output: "[0,2]", isPublic: false }
    ],
    codeTemplates: {
      c: `int* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    // Write your code here\n    \n}`,
      javascript: `function twoSum(nums, target) {\n    // Write your code here\n    \n}`,
      python: `def twoSum(nums, target):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        \n    }\n};`,
      java: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        \n    }\n}`
    }
  },
  {
    title: "Valid Parentheses",
    description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    difficulty: "Easy",
    constraints: [
      "1 <= s.length <= 10^4",
      "s consists of parentheses only: '()[]{}'"
    ],
    examples: [
      { input: 's = "()"', output: "true", explanation: "Standard matching pair." },
      { input: 's = "()[]{}"', output: "true", explanation: "All matching sets open and close in order." },
      { input: 's = "(]"', output: "false", explanation: "Closing bracket does not match open bracket." }
    ],
    testCases: [
      { input: '"()"', output: "true", isPublic: true },
      { input: '"()[]{}"', output: "true", isPublic: true },
      { input: '"(]"', output: "false", isPublic: false },
      { input: '"([)]"', output: "false", isPublic: false },
      { input: '"{[]}"', output: "true", isPublic: false },
      { input: '"["', output: "false", isPublic: false }
    ],
    codeTemplates: {
      c: `bool isValid(char* s) {\n    // Write your code here\n    \n}`,
      javascript: `function isValid(s) {\n    // Write your code here\n    \n}`,
      python: `def isValid(s):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    bool isValid(string s) {\n        \n    }\n};`,
      java: `class Solution {\n    public boolean isValid(String s) {\n        \n    }\n}`
    }
  },
  {
    title: "Reverse String",
    description: `Write a function that reverses a string. The input string is given as an array of characters \`s\`.

You must do this by modifying the input array **in-place** with \`O(1)\` extra memory.`,
    difficulty: "Easy",
    constraints: [
      "1 <= s.length <= 10^5",
      "s[i] is a printable ascii character."
    ],
    examples: [
      { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]' },
      { input: 's = ["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]' }
    ],
    testCases: [
      { input: '["h","e","l","l","o"]', output: '["o","l","l","e","h"]', isPublic: true },
      { input: '["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]', isPublic: true },
      { input: '["a"]', output: '["a"]', isPublic: false },
      { input: '["a","b"]', output: '["b","a"]', isPublic: false }
    ],
    codeTemplates: {
      c: `void reverseString(char* s, int sSize) {\n    // Write your code here\n    \n}`,
      javascript: `function reverseString(s) {\n    // Write your code here\n    \n}`,
      python: `def reverseString(s):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    void reverseString(vector<char>& s) {\n        \n    }\n};`,
      java: `class Solution {\n    public void reverseString(char[] s) {\n        \n    }\n}`
    }
  },
  {
    title: "FizzBuzz",
    description: `Given an integer \`n\`, return *a string array \`answer\` (1-indexed) where*:

- \`answer[i] == "FizzBuzz"\` if \`i\` is divisible by \`3\` and \`5\`.
- \`answer[i] == "Fizz"\` if \`i\` is divisible by \`3\`.
- \`answer[i] == "Buzz"\` if \`i\` is divisible by \`5\`.
- \`answer[i] == i\` (as a string) if none of the above conditions are true.`,
    difficulty: "Easy",
    constraints: ["1 <= n <= 10^4"],
    examples: [
      { input: "n = 3", output: '["1","2","Fizz"]' },
      { input: "n = 5", output: '["1","2","Fizz","4","Buzz"]' }
    ],
    testCases: [
      { input: "3", output: '["1","2","Fizz"]', isPublic: true },
      { input: "5", output: '["1","2","Fizz","4","Buzz"]', isPublic: true },
      { input: "15", output: '["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]', isPublic: false },
      { input: "1", output: '["1"]', isPublic: false }
    ],
    codeTemplates: {
      c: `char** fizzBuzz(int n, int* returnSize) {\n    // Write your code here\n    \n}`,
      javascript: `function fizzBuzz(n) {\n    // Write your code here\n    \n}`,
      python: `def fizzBuzz(n):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<string> fizzBuzz(int n) {\n        \n    }\n};`,
      java: `class Solution {\n    public List<String> fizzBuzz(int n) {\n        \n    }\n}`
    }
  },
  {
    title: "Best Time to Buy and Sell Stock",
    description: `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`i\`th day.

You want to maximize your profit by choosing a **single day** to buy one stock and choosing a **different day in the future** to sell that stock.

Return *the maximum profit you can achieve from this transaction*. If you cannot achieve any profit, return \`0\`.`,
    difficulty: "Easy",
    constraints: ["1 <= prices.length <= 10^5", "0 <= prices[i] <= 10^4"],
    examples: [
      { input: "prices = [7,1,5,3,6,4]", output: "5", explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6 - 1 = 5." },
      { input: "prices = [7,6,4,3,1]", output: "0", explanation: "No profitable transaction is possible." }
    ],
    testCases: [
      { input: "[7,1,5,3,6,4]", output: "5", isPublic: true },
      { input: "[7,6,4,3,1]", output: "0", isPublic: true },
      { input: "[2,4,1]", output: "2", isPublic: false },
      { input: "[1,2,3,4,5]", output: "4", isPublic: false }
    ],
    codeTemplates: {
      c: `int maxProfit(int* prices, int pricesSize) {\n    // Write your code here\n    \n}`,
      javascript: `function maxProfit(prices) {\n    // Write your code here\n    \n}`,
      python: `def maxProfit(prices):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        \n    }\n};`,
      java: `class Solution {\n    public int maxProfit(int[] prices) {\n        \n    }\n}`
    }
  },

  // ================= MEDIUM (7) =================
  {
    title: "Maximum Subarray",
    description: `Given an integer array \`nums\`, find the contiguous subarray with the largest sum, and return *its sum*.`,
    difficulty: "Medium",
    constraints: ["1 <= nums.length <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    examples: [
      { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "The subarray [4,-1,2,1] has the largest sum 6." },
      { input: "nums = [1]", output: "1" }
    ],
    testCases: [
      { input: "[-2,1,-3,4,-1,2,1,-5,4]", output: "6", isPublic: true },
      { input: "[1]", output: "1", isPublic: true },
      { input: "[5,4,-1,7,8]", output: "23", isPublic: false },
      { input: "[-3,-2,-1,-4]", output: "-1", isPublic: false }
    ],
    codeTemplates: {
      c: `int maxSubArray(int* nums, int numsSize) {\n    // Write your code here\n    \n}`,
      javascript: `function maxSubArray(nums) {\n    // Write your code here\n    \n}`,
      python: `def maxSubArray(nums):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        \n    }\n};`,
      java: `class Solution {\n    public int maxSubArray(int[] nums) {\n        \n    }\n}`
    }
  },
  {
    title: "Coin Change",
    description: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return *the fewest number of coins that you need to make up that amount*. If that amount of money cannot be made up by any combination of the coins, return \`-1\`.`,
    difficulty: "Medium",
    constraints: ["1 <= coins.length <= 12", "1 <= coins[i] <= 2^31 - 1", "0 <= amount <= 10^4"],
    examples: [
      { input: "coins = [1,2,5], amount = 11", output: "3", explanation: "11 = 5 + 5 + 1" },
      { input: "coins = [2], amount = 3", output: "-1" }
    ],
    testCases: [
      { input: "[1,2,5]\n11", output: "3", isPublic: true },
      { input: "[2]\n3", output: "-1", isPublic: true },
      { input: "[1]\n0", output: "0", isPublic: false },
      { input: "[1,3,4,5]\n7", output: "2", isPublic: false }
    ],
    codeTemplates: {
      c: `int coinChange(int* coins, int coinsSize, int amount) {\n    // Write your code here\n    \n}`,
      javascript: `function coinChange(coins, amount) {\n    // Write your code here\n    \n}`,
      python: `def coinChange(coins, amount):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        \n    }\n};`,
      java: `class Solution {\n    public int coinChange(int[] coins, int amount) {\n        \n    }\n}`
    }
  },
  {
    title: "Product of Array Except Self",
    description: `Given an integer array \`nums\`, return *an array \`answer\` such that \`answer[i]\` is equal to the product of all the elements of \`nums\` except \`nums[i]\`*.

You must write an algorithm that runs in \`O(n)\` time and without using the division operation.`,
    difficulty: "Medium",
    constraints: ["2 <= nums.length <= 10^5", "-30 <= nums[i] <= 30"],
    examples: [
      { input: "nums = [1,2,3,4]", output: "[24,12,8,6]" },
      { input: "nums = [-1,1,0,-3,3]", output: "[0,0,9,0,0]" }
    ],
    testCases: [
      { input: "[1,2,3,4]", output: "[24,12,8,6]", isPublic: true },
      { input: "[-1,1,0,-3,3]", output: "[0,0,9,0,0]", isPublic: true },
      { input: "[2,3]", output: "[3,2]", isPublic: false },
      { input: "[0,0]", output: "[0,0]", isPublic: false }
    ],
    codeTemplates: {
      c: `int* productExceptSelf(int* nums, int numsSize, int* returnSize) {\n    // Write your code here\n    \n}`,
      javascript: `function productExceptSelf(nums) {\n    // Write your code here\n    \n}`,
      python: `def productExceptSelf(nums):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<int> productExceptSelf(vector<int>& nums) {\n        \n    }\n};`,
      java: `class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        \n    }\n}`
    }
  },
  {
    title: "Longest Substring Without Repeating Characters",
    description: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
    difficulty: "Medium",
    constraints: ["0 <= s.length <= 5 * 10^4", "s consists of English letters, digits, symbols and spaces."],
    examples: [
      { input: 's = "abcabcbb"', output: "3", explanation: 'The answer is "abc", with length 3.' },
      { input: 's = "bbbbb"', output: "1", explanation: 'The answer is "b", with length 1.' }
    ],
    testCases: [
      { input: '"abcabcbb"', output: "3", isPublic: true },
      { input: '"bbbbb"', output: "1", isPublic: true },
      { input: '"pwwkew"', output: "3", isPublic: false },
      { input: '""', output: "0", isPublic: false }
    ],
    codeTemplates: {
      c: `int lengthOfLongestSubstring(char* s) {\n    // Write your code here\n    \n}`,
      javascript: `function lengthOfLongestSubstring(s) {\n    // Write your code here\n    \n}`,
      python: `def lengthOfLongestSubstring(s):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        \n    }\n};`,
      java: `class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        \n    }\n}`
    }
  },
  {
    title: "Container With Most Water",
    description: `You are given an integer array \`height\` of length \`n\`. Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return *the maximum amount of water a container can store*.`,
    difficulty: "Medium",
    constraints: ["2 <= height.length <= 10^5", "0 <= height[i] <= 10^4"],
    examples: [
      { input: "height = [1,8,6,2,5,4,8,3,7]", output: "49" },
      { input: "height = [1,1]", output: "1" }
    ],
    testCases: [
      { input: "[1,8,6,2,5,4,8,3,7]", output: "49", isPublic: true },
      { input: "[1,1]", output: "1", isPublic: true },
      { input: "[4,3,2,1,4]", output: "16", isPublic: false },
      { input: "[1,2,1]", output: "2", isPublic: false }
    ],
    codeTemplates: {
      c: `int maxArea(int* height, int heightSize) {\n    // Write your code here\n    \n}`,
      javascript: `function maxArea(height) {\n    // Write your code here\n    \n}`,
      python: `def maxArea(height):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    int maxArea(vector<int>& height) {\n        \n    }\n};`,
      java: `class Solution {\n    public int maxArea(int[] height) {\n        \n    }\n}`
    }
  },
  {
    title: "House Robber",
    description: `You are a professional robber planning to rob houses along a street. Adjacent houses have security systems connected, so you cannot rob two adjacent houses on the same night.

Given an integer array \`nums\` representing the amount of money of each house, return *the maximum amount of money you can rob tonight without alerting the police*.`,
    difficulty: "Medium",
    constraints: ["1 <= nums.length <= 100", "0 <= nums[i] <= 400"],
    examples: [
      { input: "nums = [1,2,3,1]", output: "4", explanation: "Rob house 1 (1) and house 3 (3) = 4." },
      { input: "nums = [2,7,9,3,1]", output: "12", explanation: "Rob house 1 (2), house 3 (9), house 5 (1) = 12." }
    ],
    testCases: [
      { input: "[1,2,3,1]", output: "4", isPublic: true },
      { input: "[2,7,9,3,1]", output: "12", isPublic: true },
      { input: "[2,1,1,2]", output: "4", isPublic: false },
      { input: "[5]", output: "5", isPublic: false }
    ],
    codeTemplates: {
      c: `int rob(int* nums, int numsSize) {\n    // Write your code here\n    \n}`,
      javascript: `function rob(nums) {\n    // Write your code here\n    \n}`,
      python: `def rob(nums):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    int rob(vector<int>& nums) {\n        \n    }\n};`,
      java: `class Solution {\n    public int rob(int[] nums) {\n        \n    }\n}`
    }
  },
  {
    title: "Search in Rotated Sorted Array",
    description: `Given an integer array \`nums\` sorted in ascending order (with distinct values) that is possibly rotated at an unknown pivot index, and an integer \`target\`, return *the index of \`target\` if it is in \`nums\`, or \`-1\` if it is not in \`nums\`*.

You must write an algorithm with \`O(log n)\` runtime complexity.`,
    difficulty: "Medium",
    constraints: ["1 <= nums.length <= 5000", "-10^4 <= nums[i] <= 10^4", "All values of nums are unique."],
    examples: [
      { input: "nums = [4,5,6,7,0,1,2], target = 0", output: "4" },
      { input: "nums = [4,5,6,7,0,1,2], target = 3", output: "-1" }
    ],
    testCases: [
      { input: "[4,5,6,7,0,1,2]\n0", output: "4", isPublic: true },
      { input: "[4,5,6,7,0,1,2]\n3", output: "-1", isPublic: true },
      { input: "[1]\n0", output: "-1", isPublic: false },
      { input: "[5,1,3]\n3", output: "2", isPublic: false }
    ],
    codeTemplates: {
      c: `int search(int* nums, int numsSize, int target) {\n    // Write your code here\n    \n}`,
      javascript: `function search(nums, target) {\n    // Write your code here\n    \n}`,
      python: `def search(nums, target):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        \n    }\n};`,
      java: `class Solution {\n    public int search(int[] nums, int target) {\n        \n    }\n}`
    }
  },

  // ================= HARD (3) =================
  {
    title: "Trapping Rain Water",
    description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is \`1\`, compute how much water it can trap after raining.`,
    difficulty: "Hard",
    constraints: ["1 <= height.length <= 2 * 10^4", "0 <= height[i] <= 10^5"],
    examples: [
      { input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6" },
      { input: "height = [4,2,0,3,2,5]", output: "9" }
    ],
    testCases: [
      { input: "[0,1,0,2,1,0,1,3,2,1,2,1]", output: "6", isPublic: true },
      { input: "[4,2,0,3,2,5]", output: "9", isPublic: true },
      { input: "[2,0,2]", output: "2", isPublic: false },
      { input: "[1,2,3,4]", output: "0", isPublic: false }
    ],
    codeTemplates: {
      c: `int trap(int* height, int heightSize) {\n    // Write your code here\n    \n}`,
      javascript: `function trap(height) {\n    // Write your code here\n    \n}`,
      python: `def trap(height):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    int trap(vector<int>& height) {\n        \n    }\n};`,
      java: `class Solution {\n    public int trap(int[] height) {\n        \n    }\n}`
    }
  },
  {
    title: "Edit Distance",
    description: `Given two strings \`word1\` and \`word2\`, return *the minimum number of operations required to convert \`word1\` to \`word2\`*.

You have the following three operations permitted on a word:
- Insert a character
- Delete a character
- Replace a character`,
    difficulty: "Hard",
    constraints: ["0 <= word1.length, word2.length <= 500", "word1 and word2 consist of lowercase English letters."],
    examples: [
      { input: 'word1 = "horse", word2 = "ros"', output: "3", explanation: "horse -> rorse -> rose -> ros" },
      { input: 'word1 = "intention", word2 = "execution"', output: "5" }
    ],
    testCases: [
      { input: '"horse"\n"ros"', output: "3", isPublic: true },
      { input: '"intention"\n"execution"', output: "5", isPublic: true },
      { input: '""\n"abc"', output: "3", isPublic: false },
      { input: '"abc"\n"abc"', output: "0", isPublic: false }
    ],
    codeTemplates: {
      c: `int minDistance(char* word1, char* word2) {\n    // Write your code here\n    \n}`,
      javascript: `function minDistance(word1, word2) {\n    // Write your code here\n    \n}`,
      python: `def minDistance(word1, word2):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    int minDistance(string word1, string word2) {\n        \n    }\n};`,
      java: `class Solution {\n    public int minDistance(String word1, String word2) {\n        \n    }\n}`
    }
  },
  {
    title: "Longest Valid Parentheses",
    description: `Given a string containing just the characters \`'('\` and \`')'\`, return *the length of the longest valid (well-formed) parentheses substring*.`,
    difficulty: "Hard",
    constraints: ["0 <= s.length <= 3 * 10^4", "s[i] is '(' or ')'."],
    examples: [
      { input: 's = "(()"', output: "2", explanation: 'The longest valid parentheses substring is "()".' },
      { input: 's = ")()())"', output: "4", explanation: 'The longest valid parentheses substring is "()()".' }
    ],
    testCases: [
      { input: '"(()"', output: "2", isPublic: true },
      { input: '")()())"', output: "4", isPublic: true },
      { input: '""', output: "0", isPublic: false },
      { input: '"()(())"', output: "6", isPublic: false }
    ],
    codeTemplates: {
      c: `int longestValidParentheses(char* s) {\n    // Write your code here\n    \n}`,
      javascript: `function longestValidParentheses(s) {\n    // Write your code here\n    \n}`,
      python: `def longestValidParentheses(s):\n    # Write your code here\n    pass`,
      cpp: `class Solution {\npublic:\n    int longestValidParentheses(string s) {\n        \n    }\n};`,
      java: `class Solution {\n    public int longestValidParentheses(String s) {\n        \n    }\n}`
    }
  }
];
