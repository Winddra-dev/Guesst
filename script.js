// Hat options
const hatOptions = [
    '👑', '🎩', '🧢', '🎓', '🪖', '🤠', '🎅',
    '🧙', '👒', '🎪', '☘️', '🍄', '🦴', '🌸', '🔥'
];

// Emoji options for avatars
const emojiOptions = [
    '😊', '😎', '🤓', '😺', '🐶', '🐼', '🦊', '🐸',
    '🦁', '🐯', '🐨', '🐷'
];

// Emoji options for avatars
const emojiOptions = [
    '😊', '😎', '🤓', '😺', '🐶', '🐼', '🦊', '🐸',
    '🦁', '🐯', '🐨// Word Database - 50 words per language
const wordDatabase = {
    en: [
        'elephant', 'mountain', 'butterfly', 'chocolate', 'umbrella',
        'piano', 'guitar', 'dolphin', 'rainbow', 'wizard',
        'dragon', 'castle', 'treasure', 'adventure', 'mystery',
        'jungle', 'desert', 'ocean', 'forest', 'island',
        'rocket', 'robot', 'planet', 'galaxy', 'comet',
        'diamond', 'emerald', 'crystal', 'jewel', 'crown',
        'knight', 'warrior', 'champion', 'hero', 'legend',
        'storm', 'thunder', 'lightning', 'blizzard', 'tornado',
        'phoenix', 'unicorn', 'griffin', 'mermaid', 'centaur',
        'magic', 'spell', 'potion', 'wand', 'enchant'
    ],
    id: [
        'gajah', 'gunung', 'kupu', 'cokelat', 'payung',
        'piano', 'gitar', 'lumba', 'pelangi', 'penyihir',
        'naga', 'istana', 'harta', 'petualangan', 'misteri',
        'hutan', 'padang', 'samudra', 'rimba', 'pulau',
        'roket', 'robot', 'planet', 'galaksi', 'komet',
        'berlian', 'zamrud', 'kristal', 'permata', 'mahkota',
        'ksatria', 'pejuang', 'juara', 'pahlawan', 'legenda',
        'badai', 'guntur', 'petir', 'salju', 'angin',
        'phoenix', 'unicorn', 'griffin', 'putri', 'centaur',
        'sihir', 'mantra', 'ramuan', 'tongkat', 'pesona'
    ],
    jp: [
        'ぞう', 'やま', 'ちょう', 'チョコ', 'かさ',
        'ピアノ', 'ギター', 'いるか', 'にじ', 'まほうつかい',
        'ドラゴン', 'しろ', 'たから', 'ぼうけん', 'なぞ',
        'ジャングル', 'さばく', 'うみ', 'もり', 'しま',
        'ロケット', 'ロボット', 'わくせい', 'ぎんが', 'すいせい',
        'ダイヤ', 'エメラルド', 'クリスタル', 'ほうせき', 'おうかん',
        'きし', 'せんし', 'チャンピオン', 'ヒーロー', 'でんせつ',
        'あらし', 'かみなり', 'いなずま', 'ふぶき', 'たつまき',
        'ほうおう', 'ユニコーン', 'グリフィン', 'にんぎょ', 'ケンタウロス',
        'まほう', 'じゅもん', 'くすり', 'つえ', 'まりょく'
    ]
};

// Hat options
const hatOptions = [
    '👑', '🎩', '🧢', '🎓', '🪖', '🤠', '🎅',
    '🧙', '👒', '🎪', '☘️', '🍄', '🦴', '🌸', '🔥'
];

// Color options
const colorOptions = [
    '#FFB6C1', '#87CEEB', '#98FB98', '#FFD700',
    '#FF69B4', '#9370DB', '#FF6347', '#40E0D0',
    '#FFA07A', '#20B2AA', '#DDA0DD', '#F0E68C'
];

// Game State
let gameState = {
    language: '',
    difficulty: '',
    playerCount: 0,
    players: [],
    currentPlayerIndex: 0,
    currentWord: '',
    guessedLetters: [],
    remainingLives: 0,
    maxLives: 0,
    isMathMode: false,
    mathQuestion: null,
    mathAnswer: null,
    mathOptions: [],
    secretClicks: 0,
    playerQuestions: [], // Track individual questions per player
    currentQuestionIndex: 0
};

// DOM Elements
const playNowBtn = document.getElementById('playNowBtn');
const gameSetup = document.getElementById('gameSetup');
const gameScreen = document.getElementById('gameScreen');
const backToHome = document.getElementById('backToHome');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const exitGame = document.getElementById('exitGame');
const endGameBtn = document.getElementById('endGameBtn');
const resultModal = document.getElementById('resultModal');
const summaryModal = document.getElementById('summaryModal');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createLetterBackground();
    setupEventListeners();
    setupNavigation();
    setupSecretMode();
});

// Create animated letter background
function createLetterBackground() {
    const container = document.getElementById('letterBackground');
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const count = 50;

    for (let i = 0; i < count; i++) {
        const letter = document.createElement('div');
        letter.className = 'letter';
        letter.textContent = letters[Math.floor(Math.random() * letters.length)];
        letter.style.left = Math.random() * 100 + '%';
        letter.style.top = Math.random() * 100 + '%';
        letter.style.animationDelay = Math.random() * 10 + 's';
        letter.style.fontSize = (Math.random() * 2 + 1) + 'rem';
        container.appendChild(letter);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Play button
    playNowBtn.addEventListener('click', () => {
        gameSetup.classList.remove('hidden');
        showStep('languageStep');
    });

    // Back button
    backToHome.addEventListener('click', () => {
        gameSetup.classList.add('hidden');
        resetGame();
    });

    // Language selection
    document.querySelectorAll('.language-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.language-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            gameState.language = btn.dataset.lang;
            gameState.isMathMode = (btn.dataset.lang === 'math');
            
            // Update difficulty descriptions for math mode
            if (gameState.isMathMode) {
                document.getElementById('easyDesc').textContent = '15 attempts - Basic';
                document.getElementById('mediumDesc').textContent = '15 attempts - Advanced';
                document.getElementById('hardDesc').textContent = '15 attempts - Complex';
            } else {
                document.getElementById('easyDesc').textContent = 'Unlimited attempts';
                document.getElementById('mediumDesc').textContent = '5 attempts';
                document.getElementById('hardDesc').textContent = '3 attempts';
            }
            
            setTimeout(() => showStep('playerStep'), 300);
        });
    });

    // Player count selection
    document.querySelectorAll('.player-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.player-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            gameState.playerCount = parseInt(btn.dataset.players);
            setTimeout(() => showStep('difficultyStep'), 300);
        });
    });

    // Difficulty selection
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            gameState.difficulty = btn.dataset.difficulty;
            
            // Set lives based on difficulty and mode
            if (gameState.isMathMode) {
                gameState.maxLives = 15; // Always 15 for math mode
            } else {
                if (gameState.difficulty === 'easy') {
                    gameState.maxLives = Infinity;
                } else if (gameState.difficulty === 'medium') {
                    gameState.maxLives = 5;
                } else {
                    gameState.maxLives = 3;
                }
            }
            
            setTimeout(() => {
                setupAvatarCustomization();
                showStep('avatarStep');
            }, 300);
        });
    });

    // Start game button
    document.getElementById('startGameBtn').addEventListener('click', startGame);

    // Exit game
    exitGame.addEventListener('click', () => {
        if (confirm('Are you sure you want to exit? All progress will be lost.')) {
            gameScreen.classList.add('hidden');
            gameSetup.classList.add('hidden');
            resetGame();
        }
    });

    // End game button
    endGameBtn.addEventListener('click', () => {
        if (confirm('End the game and show final scores?')) {
            showSummary();
        }
    });

    // Modal buttons
    document.getElementById('nextRoundBtn').addEventListener('click', () => {
        resultModal.classList.add('hidden');
        nextRound();
    });
    document.getElementById('playAgainBtn').addEventListener('click', () => {
        summaryModal.classList.add('hidden');
        gameScreen.classList.add('hidden');
        gameSetup.classList.remove('hidden');
        showStep('languageStep');
        resetGame();
    });

    document.getElementById('homeBtn').addEventListener('click', () => {
        summaryModal.classList.add('hidden');
        resultModal.classList.add('hidden');
        gameScreen.classList.add('hidden');
        gameSetup.classList.add('hidden');
        resetGame();
    });

    // Contact form
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        e.target.reset();
    });
}

// Setup secret mode
function setupSecretMode() {
    const logo = document.getElementById('logoClick');
    const mathBtn = document.getElementById('mathModeBtn');
    const secretHint = document.getElementById('secretHint');
    
    logo.addEventListener('click', () => {
        gameState.secretClicks++;
        
        if (gameState.secretClicks === 3) {
            mathBtn.classList.add('revealed');
            secretHint.classList.add('hidden');
            
            // Show celebration effect
            logo.style.transform = 'scale(1.2) rotate(360deg)';
            setTimeout(() => {
                logo.style.transform = 'scale(1) rotate(0deg)';
            }, 500);
        }
    });
}

// Generate math question based on difficulty
function generateMathQuestion() {
    const difficulty = gameState.difficulty;
    let equation, answer, options;
    
    if (difficulty === 'easy') {
        // Easy: Basic operations (+, -, ×, ÷) with 15% chance of decimals
        const useDecimal = Math.random() < 0.15;
        
        if (useDecimal) {
            // Decimal operations
            const a = (Math.random() * 20 + 5).toFixed(1);
            const b = (Math.random() * 10 + 2).toFixed(1);
            const operations = [
                { op: '+', func: (x, y) => parseFloat(x) + parseFloat(y) },
                { op: '-', func: (x, y) => parseFloat(x) - parseFloat(y) },
                { op: '×', func: (x, y) => parseFloat(x) * parseFloat(y) }
            ];
            
            const operation = operations[Math.floor(Math.random() * operations.length)];
            const result = operation.func(a, b).toFixed(1);
            
            const hidePos = Math.floor(Math.random() * 3);
            if (hidePos === 0) {
                answer = parseFloat(a);
                equation = `___ ${operation.op} ${b} = ${result}`;
            } else if (hidePos === 1) {
                answer = parseFloat(b);
                equation = `${a} ${operation.op} ___ = ${result}`;
            } else {
                answer = parseFloat(result);
                equation = `${a} ${operation.op} ${b} = ___`;
            }
            
            options = generateTrickyOptions(answer, 'decimal');
        } else {
            // Integer operations
            const operations = [
                { op: '+', func: (a, b) => a + b },
                { op: '-', func: (a, b) => a - b },
                { op: '×', func: (a, b) => a * b },
                { op: '÷', func: (a, b) => a / b }
            ];
            
            const operation = operations[Math.floor(Math.random() * operations.length)];
            let a, b, result;
            
            if (operation.op === '÷') {
                b = Math.floor(Math.random() * 9) + 2;
                result = Math.floor(Math.random() * 15) + 5;
                a = b * result;
            } else {
                a = Math.floor(Math.random() * 50) + 10;
                b = Math.floor(Math.random() * 30) + 5;
                result = operation.func(a, b);
            }
            
            const hidePos = Math.floor(Math.random() * 3);
            if (hidePos === 0) {
                answer = a;
                equation = `___ ${operation.op} ${b} = ${result}`;
            } else if (hidePos === 1) {
                answer = b;
                equation = `${a} ${operation.op} ___ = ${result}`;
            } else {
                answer = result;
                equation = `${a} ${operation.op} ${b} = ___`;
            }
            
            options = generateTrickyOptions(answer, 'integer');
        }
        
    } else if (difficulty === 'medium') {
        // Medium: Mix of fractions, decimals, powers (40% chance), and roots (40% chance)
        const rand = Math.random();
        
        if (rand < 0.3) {
            // Fractions
            const numerators = [1, 2, 3, 4, 5];
            const denominators = [2, 3, 4, 5, 6, 8];
            
            const n1 = numerators[Math.floor(Math.random() * numerators.length)];
            const d1 = denominators[Math.floor(Math.random() * denominators.length)];
            const n2 = numerators[Math.floor(Math.random() * numerators.length)];
            const d2 = d1;
            
            const operations = ['+', '-'];
            const op = operations[Math.floor(Math.random() * operations.length)];
            
            let resultN;
            if (op === '+') {
                resultN = n1 + n2;
            } else {
                resultN = Math.abs(n1 - n2);
            }
            
            const hidePos = Math.floor(Math.random() * 3);
            if (hidePos === 0) {
                answer = `${n1}/${d1}`;
                equation = `___ ${op} ${n2}/${d2} = ${resultN}/${d1}`;
            } else if (hidePos === 1) {
                answer = `${n2}/${d2}`;
                equation = `${n1}/${d1} ${op} ___ = ${resultN}/${d1}`;
            } else {
                answer = `${resultN}/${d1}`;
                equation = `${n1}/${d1} ${op} ${n2}/${d2} = ___`;
            }
            
            options = generateTrickyOptions(answer, 'fraction', d1);
            
        } else if (rand < 0.6) {
            // Decimals
            const a = (Math.random() * 20 + 5).toFixed(1);
            const b = (Math.random() * 10 + 2).toFixed(1);
            const operations = [
                { op: '+', func: (x, y) => parseFloat(x) + parseFloat(y) },
                { op: '-', func: (x, y) => parseFloat(x) - parseFloat(y) },
                { op: '×', func: (x, y) => parseFloat(x) * parseFloat(y) }
            ];
            
            const operation = operations[Math.floor(Math.random() * operations.length)];
            const result = operation.func(a, b).toFixed(1);
            
            const hidePos = Math.floor(Math.random() * 3);
            if (hidePos === 0) {
                answer = parseFloat(a);
                equation = `___ ${operation.op} ${b} = ${result}`;
            } else if (hidePos === 1) {
                answer = parseFloat(b);
                equation = `${a} ${operation.op} ___ = ${result}`;
            } else {
                answer = parseFloat(result);
                equation = `${a} ${operation.op} ${b} = ___`;
            }
            
            options = generateTrickyOptions(answer, 'decimal');
            
        } else if (rand < 0.8) {
            // Powers
            const base = Math.floor(Math.random() * 8) + 2;
            const exponent = Math.floor(Math.random() * 3) + 2;
            const result = Math.pow(base, exponent);
            
            const hidePos = Math.floor(Math.random() * 3);
            if (hidePos === 0) {
                answer = base;
                equation = `___^${exponent} = ${result}`;
            } else if (hidePos === 1) {
                answer = exponent;
                equation = `${base}^___ = ${result}`;
            } else {
                answer = result;
                equation = `${base}^${exponent} = ___`;
            }
            
            options = generateTrickyOptions(answer, 'power', base, exponent);
            
        } else {
            // Square roots
            const perfectSquares = [4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144];
            const square = perfectSquares[Math.floor(Math.random() * perfectSquares.length)];
            const root = Math.sqrt(square);
            
            const hidePos = Math.random() > 0.5 ? 0 : 1;
            if (hidePos === 0) {
                answer = square;
                equation = `√___ = ${Math.floor(root)}`;
            } else {
                answer = root;
                equation = `√${square} = ___`;
            }
            
            options = generateTrickyOptions(answer, 'root', square);
        }
        
    } else {
        // Hard: Algebra (x equations)
        const operations = ['+', '-', '×'];
        const op = operations[Math.floor(Math.random() * operations.length)];
        
        // Generate ax + b = c format
        const a = Math.floor(Math.random() * 5) + 2; // coefficient
        const x = Math.floor(Math.random() * 10) + 1; // unknown value
        const b = Math.floor(Math.random() * 15) + 5;
        
        let c;
        if (op === '+') {
            c = a * x + b;
            equation = `${a}x + ${b} = ${c}`;
        } else if (op === '-') {
            c = a * x - b;
            equation = `${a}x - ${b} = ${c}`;
        } else {
            // ax = c format for multiplication
            c = a * x;
            equation = `${a}x = ${c}`;
        }
        
        answer = x;
        options = generateTrickyOptions(answer, 'algebra', a, b, c);
    }
    
    gameState.mathQuestion = equation;
    gameState.mathAnswer = answer;
    gameState.mathOptions = options;
}

// Generate tricky answer options
function generateTrickyOptions(correctAnswer, type, ...params) {
    let options = [correctAnswer];
    
    if (type === 'integer') {
        options.push(correctAnswer + 1);
        options.push(correctAnswer - 1);
        options.push(correctAnswer + 9);
        options.push(correctAnswer - 9);
        options.push(Math.floor(correctAnswer * 1.5));
        options.push(Math.floor(correctAnswer * 0.5));
        options.push(correctAnswer + 10);
        
    } else if (type === 'decimal') {
        options.push((correctAnswer + 0.1).toFixed(1));
        options.push((correctAnswer - 0.1).toFixed(1));
        options.push((correctAnswer * 1.5).toFixed(1));
        options.push((correctAnswer * 0.5).toFixed(1));
        options.push((correctAnswer + 1).toFixed(1));
        options.push((correctAnswer - 1).toFixed(1));
        options = options.map(o => parseFloat(o));
        
    } else if (type === 'fraction') {
        const denominator = params[0];
        const numerator = parseInt(correctAnswer.split('/')[0]);
        
        options.push(`${numerator + 1}/${denominator}`);
        options.push(`${numerator - 1}/${denominator}`);
        options.push(`${numerator + 2}/${denominator}`);
        options.push(`${numerator}/${denominator + 1}`);
        options.push(`${numerator * 2}/${denominator}`);
        options.push(`${Math.floor(numerator / 2)}/${denominator}`);
        
    } else if (type === 'power') {
        const base = params[0];
        const exp = params[1];
        
        options.push(correctAnswer + base);
        options.push(correctAnswer - base);
        options.push(correctAnswer * 2);
        options.push(Math.floor(correctAnswer / 2));
        options.push(Math.pow(base, exp + 1));
        options.push(Math.pow(base, exp - 1));
        
    } else if (type === 'root') {
        options.push(correctAnswer + 1);
        options.push(correctAnswer - 1);
        options.push(correctAnswer * 2);
        options.push(Math.floor(correctAnswer / 2));
        options.push(correctAnswer + 5);
        options.push(correctAnswer - 5);
        
    } else if (type === 'algebra') {
        // params: a, b, c from ax + b = c
        options.push(correctAnswer + 1);
        options.push(correctAnswer - 1);
        options.push(correctAnswer + 2);
        options.push(correctAnswer - 2);
        options.push(correctAnswer * 2);
        options.push(Math.floor(correctAnswer / 2));
        options.push(correctAnswer + 5);
    }
    
    // Remove duplicates and invalid values
    options = [...new Set(options)].filter(o => {
        if (typeof o === 'string') return o.includes('/');
        return o > 0;
    });
    
    // Shuffle and take first 8
    options = options.sort(() => Math.random() - 0.5).slice(0, 8);
    
    // Ensure correct answer is included
    if (!options.includes(correctAnswer)) {
        options[Math.floor(Math.random() * options.length)] = correctAnswer;
    }
    
    return options.sort(() => Math.random() - 0.5);
}

// Setup navigation
function setupNavigation() {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href');
            document.querySelector(target).scrollIntoView({ behavior: 'smooth' });
            navMenu.classList.remove('active');
            
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// Show setup step
function showStep(stepId) {
    document.querySelectorAll('.setup-step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById(stepId).classList.add('active');
}

// Setup avatar customization
function setupAvatarCustomization() {
    const container = document.getElementById('playerCustomization');
    container.innerHTML = '';

    for (let i = 0; i < gameState.playerCount; i++) {
        const playerSetup = document.createElement('div');
        playerSetup.className = 'player-avatar-setup';
        playerSetup.innerHTML = `
            <h3>Player ${i + 1}</h3>
            <div class="avatar-preview">
                <div class="avatar-display" data-player="${i}" style="background: ${colorOptions[i % colorOptions.length]}">
                    <div class="avatar-hat">${hatOptions[0]}</div>
                    <div class="avatar-emoji">${emojiOptions[i % emojiOptions.length]}</div>
                </div>
            </div>
            <div class="emoji-selector">
                <h4>Choose Emoji</h4>
                <div class="emoji-options" data-player="${i}">
                    ${emojiOptions.map((emoji, idx) => `
                        <div class="emoji-option ${idx === (i % emojiOptions.length) ? 'selected' : ''}" 
                             data-emoji="${emoji}">${emoji}</div>
                    `).join('')}
                </div>
            </div>
            <div class="color-selector">
                <h4>Choose Color</h4>
                <div class="color-options" data-player="${i}">
                    ${colorOptions.map((color, idx) => `
                        <div class="color-option ${idx === (i % colorOptions.length) ? 'selected' : ''}" 
                             style="background: ${color}" 
                             data-color="${color}"></div>
                    `).join('')}
                </div>
            </div>
            <div class="hat-selector">
                <h4>Choose Hat</h4>
                <div class="hat-options" data-player="${i}">
                    ${hatOptions.map((hat, idx) => `
                        <div class="hat-option ${idx === 0 ? 'selected' : ''}" data-hat="${hat}">${hat}</div>
                    `).join('')}
                </div>
            </div>
        `;
        container.appendChild(playerSetup);

        // Initialize player data
        gameState.players[i] = {
            id: i + 1,
            name: `Player ${i + 1}`,
            emoji: emojiOptions[i % emojiOptions.length],
            color: colorOptions[i % colorOptions.length],
            hat: hatOptions[0],
            score: 0,
            currentAttempts: 0
        };
    }

    // Add event listeners for emoji customization
    document.querySelectorAll('.emoji-option').forEach(option => {
        option.addEventListener('click', (e) => {
            const playerIndex = parseInt(e.target.closest('.emoji-options').dataset.player);
            const emoji = e.target.dataset.emoji;
            
            e.target.closest('.emoji-options').querySelectorAll('.emoji-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            e.target.classList.add('selected');
            
            const avatar = document.querySelector(`.avatar-display[data-player="${playerIndex}"]`);
            avatar.querySelector('.avatar-emoji').textContent = emoji;
            gameState.players[playerIndex].emoji = emoji;
        });
    });

    // Add event listeners for color customization
    document.querySelectorAll('.color-option').forEach(option => {
        option.addEventListener('click', (e) => {
            const playerIndex = parseInt(e.target.closest('.color-options').dataset.player);
            const color = e.target.dataset.color;
            
            e.target.closest('.color-options').querySelectorAll('.color-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            e.target.classList.add('selected');
            
            const avatar = document.querySelector(`.avatar-display[data-player="${playerIndex}"]`);
            avatar.style.background = color;
            gameState.players[playerIndex].color = color;
        });
    });

    // Add event listeners for hat customization
    document.querySelectorAll('.hat-option').forEach(option => {
        option.addEventListener('click', (e) => {
            const playerIndex = parseInt(e.target.closest('.hat-options').dataset.player);
            const hat = e.target.dataset.hat;
            
            e.target.closest('.hat-options').querySelectorAll('.hat-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            e.target.classList.add('selected');
            
            const avatar = document.querySelector(`.avatar-display[data-player="${playerIndex}"]`);
            avatar.querySelector('.avatar-hat').textContent = hat;
            gameState.players[playerIndex].hat = hat;
        });
    });
}

// Start game
function startGame() {
    gameSetup.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    
    gameState.currentPlayerIndex = 0;
    gameState.currentQuestionIndex = 0;
    
    // Initialize player attempts
    gameState.players.forEach(player => {
        player.currentAttempts = 0;
        player.score = 0;
    });
    
    // Generate questions for each player
    gameState.playerQuestions = [];
    for (let i = 0; i < gameState.playerCount; i++) {
        if (gameState.isMathMode) {
            generateMathQuestion();
            gameState.playerQuestions.push({
                mathQuestion: gameState.mathQuestion,
                mathAnswer: gameState.mathAnswer,
                mathOptions: [...gameState.mathOptions]
            });
        } else {
            const words = wordDatabase[gameState.language];
            gameState.playerQuestions.push({
                word: words[Math.floor(Math.random() * words.length)].toUpperCase(),
                guessedLetters: []
            });
        }
    }
    
    loadCurrentQuestion();
    renderGame();
    
    if (gameState.isMathMode) {
        createMathOptions();
    } else {
        createKeyboard();
    }
}

// Load current question for current player
function loadCurrentQuestion() {
    const currentQuestion = gameState.playerQuestions[gameState.currentPlayerIndex];
    
    if (gameState.isMathMode) {
        gameState.mathQuestion = currentQuestion.mathQuestion;
        gameState.mathAnswer = currentQuestion.mathAnswer;
        gameState.mathOptions = currentQuestion.mathOptions;
        gameState.remainingLives = gameState.maxLives - gameState.players[gameState.currentPlayerIndex].currentAttempts;
    } else {
        gameState.currentWord = currentQuestion.word;
        gameState.guessedLetters = currentQuestion.guessedLetters || [];
        gameState.remainingLives = gameState.maxLives === Infinity ? Infinity : 
            gameState.maxLives - gameState.players[gameState.currentPlayerIndex].currentAttempts;
    }
}

// Render game
function renderGame() {
    // Render players
    const playersDisplay = document.getElementById('playersDisplay');
    playersDisplay.innerHTML = gameState.players.map((player, index) => `
        <div class="player-card ${index === gameState.currentPlayerIndex ? 'active' : ''}">
            <div class="avatar-display" style="background: ${player.color}">
                <div class="avatar-hat">${player.hat}</div>
                <div class="avatar-emoji">${player.emoji}</div>
            </div>
            <div class="player-name">${player.name}</div>
            <div class="player-score">Score: ${player.score}</div>
        </div>
    `).join('');

    // Update current player display
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    document.getElementById('currentPlayerDisplay').textContent = `${currentPlayer.name}'s Turn`;

    // Update lives display
    const livesText = gameState.maxLives === Infinity ? '∞' : gameState.remainingLives;
    document.getElementById('livesDisplay').textContent = `${gameState.isMathMode ? 'Attempts' : 'Lives'}: ${livesText}`;

    // Render word or math equation
    if (gameState.isMathMode) {
        renderMathEquation();
    } else {
        renderWord();
    }
}

// Render word
function renderWord() {
    const wordDisplay = document.getElementById('wordDisplay');
    const letters = gameState.currentWord.split('');
    
    wordDisplay.innerHTML = `
        <div class="word-letters">
            ${letters.map(letter => {
                const isGuessed = gameState.guessedLetters.includes(letter);
                return `
                    <div class="letter-box ${isGuessed ? 'revealed' : ''}">
                        ${isGuessed ? letter : ''}
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

// Render math equation
function renderMathEquation() {
    const wordDisplay = document.getElementById('wordDisplay');
    
    wordDisplay.innerHTML = `
        <div class="math-equation">
            ${gameState.mathQuestion.replace('___', '<span class="math-blank"></span>')}
        </div>
    `;
}

// Create math options
function createMathOptions() {
    const keyboard = document.getElementById('keyboard');
    
    keyboard.innerHTML = `
        <div class="math-options-grid">
            ${gameState.mathOptions.map(option => `
                <button class="math-option" data-answer="${option}">${option}</button>
            `).join('')}
        </div>
    `;
    
    document.querySelectorAll('.math-option').forEach(btn => {
        btn.addEventListener('click', () => handleMathGuess(btn.dataset.answer));
    });
}

// Create keyboard
function createKeyboard() {
    const keyboard = document.getElementById('keyboard');
    let keys;
    
    if (gameState.language === 'jp') {
        // Japanese hiragana keyboard
        keys = [
            'あ', 'い', 'う', 'え', 'お',
            'か', 'き', 'く', 'け', 'こ',
            'さ', 'し', 'す', 'せ', 'そ',
            'た', 'ち', 'つ', 'て', 'と',
            'な', 'に', 'ぬ', 'ね', 'の',
            'は', 'ひ', 'ふ', 'へ', 'ほ',
            'ま', 'み', 'む', 'め', 'も',
            'や', 'ゆ', 'よ',
            'ら', 'り', 'る', 'れ', 'ろ',
            'わ', 'を', 'ん',
            'が', 'ぎ', 'ぐ', 'げ', 'ご',
            'ざ', 'じ', 'ず', 'ぜ', 'ぞ',
            'だ', 'ぢ', 'づ', 'で', 'ど',
            'ば', 'び', 'ぶ', 'べ', 'ぼ',
            'ぱ', 'ぴ', 'ぷ', 'ぺ', 'ぽ',
            'ゃ', 'ゅ', 'ょ', 'っ',
            'ア', 'イ', 'ウ', 'エ', 'オ',
            'カ', 'キ', 'ク', 'ケ', 'コ',
            'サ', 'シ', 'ス', 'セ', 'ソ',
            'タ', 'チ', 'ツ', 'テ', 'ト',
            'ナ', 'ニ', 'ヌ', 'ネ', 'ノ',
            'ハ', 'ヒ', 'フ', 'ヘ', 'ホ',
            'マ', 'ミ', 'ム', 'メ', 'モ',
            'ヤ', 'ユ', 'ヨ',
            'ラ', 'リ', 'ル', 'レ', 'ロ',
            'ワ', 'ヲ', 'ン',
            'ガ', 'ギ', 'グ', 'ゲ', 'ゴ',
            'ザ', 'ジ', 'ズ', 'ゼ', 'ゾ',
            'ダ', 'ヂ', 'ヅ', 'デ', 'ド',
            'バ', 'ビ', 'ブ', 'ベ', 'ボ',
            'パ', 'ピ', 'プ', 'ペ', 'ポ',
            'ャ', 'ュ', 'ョ', 'ッ'
        ];
    } else {
        // Latin alphabet
        keys = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    }
    
    keyboard.innerHTML = keys.map(key => `
        <button class="key" data-key="${key}">${key}</button>
    `).join('');
    
    // Add event listeners
    document.querySelectorAll('.key').forEach(keyBtn => {
        keyBtn.addEventListener('click', () => handleGuess(keyBtn.dataset.key));
    });
}

// Handle guess
function handleGuess(letter) {
    if (gameState.guessedLetters.includes(letter)) return;
    
    gameState.guessedLetters.push(letter);
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    
    // Update keyboard
    const keyBtn = document.querySelector(`.key[data-key="${letter}"]`);
    keyBtn.disabled = true;
    
    if (gameState.currentWord.includes(letter)) {
        // Correct guess
        keyBtn.classList.add('correct');
        document.getElementById('gameMessage').textContent = '✓ Correct!';
        document.getElementById('gameMessage').style.color = 'var(--success)';
        
        renderWord();
        checkWin();
    } else {
        // Wrong guess
        keyBtn.classList.add('wrong');
        document.getElementById('gameMessage').textContent = '✗ Wrong!';
        document.getElementById('gameMessage').style.color = 'var(--danger)';
        
        currentPlayer.currentAttempts++;
        
        if (gameState.maxLives !== Infinity) {
            gameState.remainingLives--;
            document.getElementById('livesDisplay').textContent = `Lives: ${gameState.remainingLives}`;
            
            if (gameState.remainingLives === 0) {
                // Save current state and show result
                gameState.playerQuestions[gameState.currentPlayerIndex].guessedLetters = [...gameState.guessedLetters];
                showRoundResult(false);
                return;
            }
        }
        
        setTimeout(() => {
            document.getElementById('gameMessage').textContent = '';
        }, 1000);
    }
}

// Handle math guess
function handleMathGuess(selectedAnswer) {
    const correctAnswer = gameState.mathAnswer;
    const isCorrect = selectedAnswer == correctAnswer;
    
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    currentPlayer.currentAttempts++;
    
    if (isCorrect) {
        document.getElementById('gameMessage').textContent = '🎉 Correct!';
        document.getElementById('gameMessage').style.color = 'var(--success)';
        
        // Award points
        currentPlayer.score += 10;
        
        // Mark button as correct
        document.querySelectorAll('.math-option').forEach(btn => {
            if (btn.dataset.answer == correctAnswer) {
                btn.classList.add('selected');
            }
            btn.disabled = true;
        });
        
        setTimeout(() => {
            showRoundResult(true);
        }, 1000);
    } else {
        // Wrong answer - mark it red but don't show correct answer
        document.querySelectorAll('.math-option').forEach(btn => {
            if (btn.dataset.answer == selectedAnswer) {
                btn.classList.add('wrong');
                btn.disabled = true;
            }
        });
        
        document.getElementById('gameMessage').textContent = '✗ Wrong! Try again!';
        document.getElementById('gameMessage').style.color = 'var(--danger)';
        
        gameState.remainingLives--;
        document.getElementById('livesDisplay').textContent = `Attempts: ${gameState.remainingLives}`;
        
        if (gameState.remainingLives === 0) {
            // Out of attempts - show correct answer and move to next
            setTimeout(() => {
                document.querySelectorAll('.math-option').forEach(btn => {
                    if (btn.dataset.answer == correctAnswer) {
                        btn.classList.add('selected');
                    }
                    btn.disabled = true;
                });
                
                setTimeout(() => {
                    showRoundResult(false);
                }, 1500);
            }, 500);
        } else {
            setTimeout(() => {
                document.getElementById('gameMessage').textContent = '';
            }, 1000);
        }
    }
}

// Check win
function checkWin() {
    const allLettersGuessed = gameState.currentWord.split('').every(letter => 
        gameState.guessedLetters.includes(letter)
    );
    
    if (allLettersGuessed) {
        // Award points to current player
        gameState.players[gameState.currentPlayerIndex].score += 10;
        
        // Save guessed letters to player's question
        gameState.playerQuestions[gameState.currentPlayerIndex].guessedLetters = [...gameState.guessedLetters];
        
        showRoundResult(true);
    }
}

// Show round result (for one player's turn)
function showRoundResult(won) {
    const modal = document.getElementById('resultModal');
    const resultTitle = document.getElementById('resultTitle');
    const resultMessage = document.getElementById('resultMessage');
    const resultWord = document.getElementById('resultWord');
    
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    
    if (won) {
        resultTitle.textContent = '🎉 Correct!';
        resultMessage.textContent = `${currentPlayer.name} got it right!`;
        resultTitle.style.color = 'var(--success)';
    } else {
        resultTitle.textContent = '😢 Out of attempts!';
        resultMessage.textContent = `${currentPlayer.name} couldn't solve it this time.`;
        resultTitle.style.color = 'var(--danger)';
    }
    
    if (gameState.isMathMode) {
        resultWord.textContent = `Answer: ${gameState.mathAnswer}`;
    } else {
        resultWord.textContent = `The word was: ${gameState.currentWord}`;
    }
    
    modal.classList.remove('hidden');
}

// Next round (next player's turn)
function nextRound() {
    // Move to next player
    gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % gameState.playerCount;
    
    // Check if all players have played
    if (gameState.currentPlayerIndex === 0) {
        // All players finished one round
        gameState.currentQuestionIndex++;
        
        // Check if we should continue or end game
        // For now, just show summary after one round
        showSummary();
        return;
    }
    
    // Load next player's question
    loadCurrentQuestion();
    renderGame();
    
    if (gameState.isMathMode) {
        createMathOptions();
    } else {
        createKeyboard();
    }
    
    document.getElementById('gameMessage').textContent = '';
}

// Show final summary
function showSummary() {
    const summaryModal = document.getElementById('summaryModal');
    const summaryScores = document.getElementById('summaryScores');
    
    // Sort players by score
    const sortedPlayers = [...gameState.players].sort((a, b) => b.score - a.score);
    
    summaryScores.innerHTML = sortedPlayers.map((player, index) => `
        <div class="summary-player ${index === 0 ? 'winner' : ''}">
            <div class="summary-player-info">
                <div class="summary-avatar" style="background: ${player.color}">
                    <div class="avatar-hat">${player.hat}</div>
                    <div class="avatar-emoji">${player.emoji}</div>
                </div>
                <div class="summary-player-name">
                    ${index === 0 ? '👑 ' : ''}${player.name}
                </div>
            </div>
            <div class="summary-player-score">${player.score} pts</div>
        </div>
    `).join('');
    
    resultModal.classList.add('hidden');
    gameScreen.classList.add('hidden');
    summaryModal.classList.remove('hidden');
}

// Reset game
function resetGame() {
    gameState = {
        language: '',
        difficulty: '',
        playerCount: 0,
        players: [],
        currentPlayerIndex: 0,
        currentWord: '',
        guessedLetters: [],
        remainingLives: 0,
        maxLives: 0,
        isMathMode: false,
        mathQuestion: null,
        mathAnswer: null,
        mathOptions: [],
        secretClicks: 0,
        playerQuestions: [],
        currentQuestionIndex: 0
    };
    
    document.querySelectorAll('.language-btn, .player-btn, .difficulty-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
}