let xp = localStorage.getItem('xp') ? parseInt(localStorage.getItem('xp')) : 0;
let level = localStorage.getItem('level') ? parseInt(localStorage.getItem('level')) : 1;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById("xp").innerText = xp;
  document.getElementById("level").innerText = level;
});

function addXP(amount) {
  xp += amount;
  
  if (xp >= level * 50) {
    level++;
    alert("🎉 Level Up! You are now Level " + level);
  }
  
  document.getElementById("xp").innerText = xp;
  document.getElementById("level").innerText = level;
  
  localStorage.setItem('xp', xp);
  localStorage.setItem('level', level);
}

const codeTemplates = {
  palindrome: `// Palindrome Checker - JavaScript
function isPalindrome(s) {
  const cleaned = s.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  return cleaned === cleaned.split('').reverse().join('');
}

// Test cases
console.log("Testing Palindrome Checker:");
console.log(isPalindrome("racecar")); // Expected: true
console.log(isPalindrome("hello")); // Expected: false
console.log(isPalindrome("A man a plan a canal Panama")); // Expected: true
console.log(isPalindrome("race a car")); // Expected: false`,

  fizzbuzz: `// FizzBuzz - JavaScript
function fizzBuzz() {
  console.log("FizzBuzz Output (1-100):");
  let output = [];
  for (let i = 1; i <= 100; i++) {
    if (i % 15 === 0) output.push("FizzBuzz");
    else if (i % 3 === 0) output.push("Fizz");
    else if (i % 5 === 0) output.push("Buzz");
    else output.push(i);
  }
  
  // Print first 20 for demo
  for (let i = 0; i < 20; i++) {
    console.log(output[i]);
  }
  console.log("... (showing first 20 of 100)");
}

fizzBuzz();`,

  twosum: `// Two Sum - JavaScript
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}

// Test cases
console.log("Testing Two Sum:");
console.log(twoSum([2, 7, 11, 15], 9)); // Expected: [0, 1]
console.log(twoSum([3, 2, 4], 6)); // Expected: [1, 2]
console.log(twoSum([3, 3], 6)); // Expected: [0, 1]
console.log(twoSum([2, 5, 5, 11], 10)); // Expected: [1, 2]`,

  reverse: `// Reverse String - JavaScript
function reverseString(s) {
  const chars = s.split('');
  let left = 0, right = chars.length - 1;
  while (left < right) {
    [chars[left], chars[right]] = [chars[right], chars[left]];
    left++;
    right--;
  }
  return chars.join('');
}

// Test cases
console.log("Testing Reverse String:");
console.log(reverseString("hello")); // Expected: "olleh"
console.log(reverseString("JavaScript")); // Expected: "tpircSavaJ"
console.log(reverseString("12345")); // Expected: "54321"
console.log(reverseString("a")); // Expected: "a"`,

  binarysearch: `// Binary Search - JavaScript
function binarySearch(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    else if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

// Test cases
console.log("Testing Binary Search:");
console.log(binarySearch([1, 3, 5, 7, 9, 11], 7)); // Expected: 3
console.log(binarySearch([1, 3, 5, 7, 9, 11], 6)); // Expected: -1
console.log(binarySearch([1, 3, 5, 7, 9, 11], 1)); // Expected: 0
console.log(binarySearch([1, 3, 5, 7, 9, 11], 11)); // Expected: 5
console.log(binarySearch([], 5)); // Expected: -1`,

  substring: `// Longest Substring Without Repeating Characters - JavaScript
function lengthOfLongestSubstring(s) {
  const set = new Set();
  let maxLen = 0, left = 0;
  for (let right = 0; right < s.length; right++) {
    while (set.has(s[right])) {
      set.delete(s[left++]);
    }
    set.add(s[right]);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}

// Test cases
console.log("Testing Longest Substring:");
console.log(lengthOfLongestSubstring("abcabcbb")); // Expected: 3 ("abc")
console.log(lengthOfLongestSubstring("bbbbb")); // Expected: 1 ("b")
console.log(lengthOfLongestSubstring("pwwkew")); // Expected: 3 ("wke")
console.log(lengthOfLongestSubstring("")); // Expected: 0
console.log(lengthOfLongestSubstring("au")); // Expected: 2`
};

function loadTemplate(templateName) {
  const editor = document.getElementById('codeEditor');
  if (codeTemplates[templateName]) {
    editor.value = codeTemplates[templateName];
    document.getElementById('output').innerHTML = '<p class="placeholder">Output will appear here...</p>';
    alert('Template loaded! Click "Run Code" to execute it.');
  }
}

function updateLanguage() {
  const lang = document.getElementById('languageSelect').value;
  const editor = document.getElementById('codeEditor');
  
  if (lang === 'javascript') {
    editor.value = codeTemplates.palindrome;
  }
}

function runCode() {
  const language = document.getElementById('languageSelect').value;
  const code = document.getElementById('codeEditor').value;
  const outputDiv = document.getElementById('output');
  
  if (!code.trim()) {
    outputDiv.innerHTML = '<p class="error">❌ Please write some code first!</p>';
    return;
  }
  
  try {
    // Capture console output
    const originalLog = console.log;
    const logs = [];
    
    console.log = function(...args) {
      logs.push(args.map(arg => {
        if (typeof arg === 'object') {
          return JSON.stringify(arg);
        }
        return String(arg);
      }).join(' '));
    };
    
    // Execute JavaScript code
    if (language === 'javascript') {
      eval(code);
    }
    
    // Restore console.log
    console.log = originalLog;
    
    // Display output
    if (logs.length > 0) {
      outputDiv.innerHTML = '<div class="output-content">' + 
        logs.map(log => `<p>${escapeHtml(log)}</p>`).join('') + 
        '</div><p class="success">✅ Code executed successfully!</p>';
      addXP(25); // Award XP for running code
    } else {
      outputDiv.innerHTML = '<p class="success">✅ Code executed successfully! (No console output)</p>';
    }
    
  } catch (error) {
    outputDiv.innerHTML = `<p class="error">❌ Error: ${escapeHtml(error.message)}</p>`;
  }
}

function clearCode() {
  const editor = document.getElementById('codeEditor');
  if (confirm('Are you sure you want to clear the code?')) {
    editor.value = '';
    document.getElementById('output').innerHTML = '<p class="placeholder">Output will appear here...</p>';
  }
}

function copyCode() {
  const editor = document.getElementById('codeEditor');
  const code = editor.value;
  
  if (!code.trim()) {
    alert('❌ Nothing to copy!');
    return;
  }
  
  navigator.clipboard.writeText(code).then(() => {
    alert('✅ Code copied to clipboard!');
  }).catch(err => {
    alert('❌ Failed to copy: ' + err);
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}