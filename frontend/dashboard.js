let xp = localStorage.getItem('xp') ? parseInt(localStorage.getItem('xp')) : 0;
let level = localStorage.getItem('level') ? parseInt(localStorage.getItem('level')) : 1;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById("xp").innerText = xp;
  document.getElementById("level").innerText = level;
  
  loadProfile();
  updateLevelDisplay();
  loadSettings();
  checkAchievements();
});

function switchTab(tabName) {
  // Hide all tabs
  const tabs = document.querySelectorAll('.tab-content');
  tabs.forEach(tab => tab.classList.remove('active'));
  
  // Remove active class from all buttons
  const buttons = document.querySelectorAll('.tab-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  
  // Show selected tab
  document.getElementById(tabName + '-tab').classList.add('active');
  event.target.classList.add('active');
}

// Profile Functions
function loadProfile() {
  const username = localStorage.getItem('username') || 'Programmer';
  const email = localStorage.getItem('email') || 'learner@learnverse.com';
  const fullname = localStorage.getItem('fullname') || 'Future Developer';
  
  document.getElementById('username').value = username;
  document.getElementById('email').value = email;
  document.getElementById('fullname').value = fullname;
  
  // Update stats
  document.getElementById('totalXp').innerText = xp;
  document.getElementById('currentLevel').innerText = level;
  document.getElementById('coursesCompleted').innerText = localStorage.getItem('coursesCompleted') || '0';
  document.getElementById('problemsSolved').innerText = localStorage.getItem('problemsSolved') || '0';
  
  // Update progress bars
  const javaProgress = parseInt(localStorage.getItem('javaProgress')) || 0;
  const pythonProgress = parseInt(localStorage.getItem('pythonProgress')) || 0;
  const dsaProgress = parseInt(localStorage.getItem('dsaProgress')) || 0;
  document.getElementById('javaProgress').style.width = javaProgress + '%';
  document.getElementById('javaPercent').innerText = javaProgress + '%';
  
  document.getElementById('pythonProgress').style.width = pythonProgress + '%';
  document.getElementById('pythonPercent').innerText = pythonProgress + '%';
  
  document.getElementById('dsaProgress').style.width = dsaProgress + '%';
  document.getElementById('dsaPercent').innerText = dsaProgress + '%';
}

function saveProfile() {
  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;
  const fullname = document.getElementById('fullname').value;
  
  localStorage.setItem('username', username);
  localStorage.setItem('email', email);
  localStorage.setItem('fullname', fullname);
  
  alert('✅ Profile saved successfully!');
}

// Levels & Achievements Functions
function updateLevelDisplay() {
  const levelTitles = [
    'Novice Programmer',
    'Beginner Developer',
    'Intermediate Coder',
    'Advanced Developer',
    'Expert Programmer',
    'Master Developer',
    'Coding Wizard'
  ];
  
  document.getElementById('levelNumber').innerText = level;
  document.getElementById('levelNum').innerText = level;
  document.getElementById('levelTitle').innerText = levelTitles[Math.min(level - 1, 6)];
  
  // Calculate XP progress for current level
  const xpForNextLevel = level * 50;
  const xpCurrentLevel = (level - 1) * 50;
  const xpInCurrentLevel = xp - xpCurrentLevel;
  const xpNeeded = xpForNextLevel - xpCurrentLevel;
  const percentage = Math.min((xpInCurrentLevel / xpNeeded) * 100, 100);
  
  document.getElementById('xpFill').style.width = percentage + '%';
  document.getElementById('xpText').innerText = xpInCurrentLevel + ' / ' + xpNeeded + ' XP';
  
  // Update milestone
  if (level >= 5) {
    document.getElementById('milestone-level5').classList.add('completed');
  }
  if (level >= 10) {
    document.getElementById('milestone-level10').classList.add('completed');
  }
}

function checkAchievements() {
  // First Steps - auto unlocked
  
  // Knowledge Seeker - 5 lessons (tracked via local storage)
  const lessonsCompleted = parseInt(localStorage.getItem('lessonsCompleted')) || 0;
  if (lessonsCompleted >= 5) {
    document.getElementById('ach-five-lessons').classList.add('unlocked');
  }
  
  // Problem Solver - 1 problem solved
  const problemsSolved = parseInt(localStorage.getItem('problemsSolved')) || 0;
  if (problemsSolved >= 1) {
    document.getElementById('ach-first-problem').classList.add('unlocked');
  }
  
  // Code Master - 10 problems solved
  if (problemsSolved >= 10) {
    document.getElementById('ach-ten-problems').classList.add('unlocked');
  }
  
  // Rising Star - Level 5
  if (level >= 5) {
    document.getElementById('ach-level-five').classList.add('unlocked');
  }
  
  // Polyglot - All 3 languages (70% each)
  const javaProgress = parseInt(localStorage.getItem('javaProgress')) || 0;
  const pythonProgress = parseInt(localStorage.getItem('pythonProgress')) || 0;
  const jsProgress = parseInt(localStorage.getItem('jsProgress')) || 0;
  
  if (javaProgress >= 70 && pythonProgress >= 70 && jsProgress >= 70) {
    document.getElementById('ach-all-languages').classList.add('unlocked');
  }
}

// Settings Functions
function loadSettings() {
  const theme = localStorage.getItem('theme') || 'dark';
  const fontSize = localStorage.getItem('fontSize') || 'medium';
  const emailNotif = localStorage.getItem('emailNotif') !== 'false';
  const pushNotif = localStorage.getItem('pushNotif') !== 'false';
  const weeklyReminder = localStorage.getItem('weeklyReminder') !== 'false';
  const publicProfile = localStorage.getItem('publicProfile') !== 'false';
  const shareStats = localStorage.getItem('shareStats') === 'true';
  const difficulty = localStorage.getItem('difficulty') || 'beginner';
  const language = localStorage.getItem('language') || 'english';
  
  document.getElementById('themeSelect').value = theme;
  document.getElementById('fontSizeSelect').value = fontSize;
  document.getElementById('emailNotif').checked = emailNotif;
  document.getElementById('pushNotif').checked = pushNotif;
  document.getElementById('weeklyReminder').checked = weeklyReminder;
  document.getElementById('publicProfile').checked = publicProfile;
  document.getElementById('shareStats').checked = shareStats;
  document.getElementById('difficultySelect').value = difficulty;
  document.getElementById('languageSelect').value = language;
  
  applyTheme(theme);
  applyFontSize(fontSize);
}

function saveSettings() {
  const theme = document.getElementById('themeSelect').value;
  const fontSize = document.getElementById('fontSizeSelect').value;
  const emailNotif = document.getElementById('emailNotif').checked;
  const pushNotif = document.getElementById('pushNotif').checked;
  const weeklyReminder = document.getElementById('weeklyReminder').checked;
  const publicProfile = document.getElementById('publicProfile').checked;
  const shareStats = document.getElementById('shareStats').checked;
  const difficulty = document.getElementById('difficultySelect').value;
  const language = document.getElementById('languageSelect').value;
  
  localStorage.setItem('theme', theme);
  localStorage.setItem('fontSize', fontSize);
  localStorage.setItem('emailNotif', emailNotif);
  localStorage.setItem('pushNotif', pushNotif);
  localStorage.setItem('weeklyReminder', weeklyReminder);
  localStorage.setItem('publicProfile', publicProfile);
  localStorage.setItem('shareStats', shareStats);
  localStorage.setItem('difficulty', difficulty);
  localStorage.setItem('language', language);
  
  applyTheme(theme);
  applyFontSize(fontSize);
  
  alert('✅ Settings saved successfully!');
}

function applyTheme(theme) {
  if (theme === 'light') {
    document.body.style.filter = 'invert(1)';
  } else {
    document.body.style.filter = 'none';
  }
}

function applyFontSize(size) {
  let fontSize = '16px';
  if (size === 'small') fontSize = '14px';
  else if (size === 'large') fontSize = '18px';
  
  document.body.style.fontSize = fontSize;
}

function resetProgress() {
  if (confirm('⚠️ Are you sure? This will delete all your progress. This cannot be undone.')) {
    localStorage.clear();
    xp = 0;
    level = 1;
    alert('✅ Progress reset successfully. Please refresh the page.');
    setTimeout(() => location.reload(), 1000);
  }
}

function logout() {
  if (confirm('Are you sure you want to logout?')) {
    alert('👋 You have been logged out. Redirecting to home...');
    window.location.href = 'index.html';
  }
}

// Add XP and Level tracking
function addXP(amount) {
  xp += amount;
  
  if (xp >= level * 50) {
    level++;
    alert("🎉 Level Up! You are now Level " + level);
  }
  
  localStorage.setItem('xp', xp);
  localStorage.setItem('level', level);
  
  document.getElementById("xp").innerText = xp;
  document.getElementById("level").innerText = level;
}