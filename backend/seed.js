const mongoose = require('mongoose');
const Problem = require('./models/Problem');
require('dotenv').config();

const problems = [
  {
    title: "Palindrome Checker",
    difficulty: "easy",
    xp: 100,
    time: "10 min",
    description: "Write a function to check if a string is a palindrome (reads the same forwards and backwards).",
    examples: `Input: "racecar"
Output: true

Input: "hello"
Output: false

Input: "A man a plan a canal Panama"
Output: true (ignoring spaces and case)`,
    approach: `1. Remove spaces and convert to lowercase
2. Compare the string with its reverse`,
    language: "javascript",
    testCases: [
      { input: '"racecar"', expectedOutput: "true" },
      { input: '"hello"', expectedOutput: "false" }
    ]
  },
  {
    title: "Two Sum",
    difficulty: "easy",
    xp: 100,
    time: "15 min",
    description: "Given an array of integers and a target sum, return indices of two numbers that add up to the target.",
    examples: `Input: nums = [2,7,11,15], target = 9
Output: [0,1]

Input: nums = [3,2,4], target = 6
Output: [1,2]`,
    approach: `1. Use a hash map to store numbers and their indices
2. For each number, check if target - number exists in map`,
    language: "javascript",
    testCases: [
      { input: "[2,7,11,15], 9", expectedOutput: "[0,1]" },
      { input: "[3,2,4], 6", expectedOutput: "[1,2]" }
    ]
  },
  {
    title: "Valid Parentheses",
    difficulty: "medium",
    xp: 150,
    time: "20 min",
    description: "Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    examples: `Input: "()"
Output: true

Input: "()[]{}"
Output: true

Input: "(]"
Output: false`,
    approach: `1. Use a stack to keep track of opening brackets
2. For each closing bracket, check if it matches the top of stack`,
    language: "javascript",
    testCases: [
      { input: '"()"', expectedOutput: "true" },
      { input: '"(]"', expectedOutput: "false" }
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/learnverse');
    await Problem.deleteMany({});
    await Problem.insertMany(problems);
    console.log('Database seeded successfully');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();