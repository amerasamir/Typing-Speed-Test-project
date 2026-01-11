// ============================================
// TYPING SPEED TEST - MAIN APPLICATION
// ============================================

class TypingSpeedTest {
    constructor() {
        // DOM Elements
        this.textDisplay = document.getElementById('text-display');
        this.typingInput = document.getElementById('typing-input');
        this.timerElement = document.getElementById('timer');
        this.wpmElement = document.getElementById('wpm');
        this.accuracyElement = document.getElementById('accuracy');
        this.charactersElement = document.getElementById('characters');
        this.resetBtn = document.getElementById('reset-btn');
        this.languageSelect = document.getElementById('language-select');

        // State Variables
        this.currentText = '';
        this.currentIndex = 0;
        this.startTime = null;
        this.timerInterval = null;
        this.timeRemaining = 60; // Default 60 seconds
        this.totalKeystrokes = 0;
        this.correctKeystrokes = 0;
        this.isTestActive = false;
        this.isTestComplete = false;
        this.currentLanguage = 'en';
        this.lastInputLength = 0;

        // English Text Samples
        this.textSamplesEN = [
            "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet and is commonly used for typing practice.",
            "Programming is the art of telling a computer what to do through a series of instructions. It requires logic, creativity, and problem-solving skills.",
            "Technology has revolutionized the way we communicate, work, and live. From smartphones to artificial intelligence, innovation continues to shape our future.",
            "The ocean covers more than seventy percent of Earth's surface. It contains countless species and plays a crucial role in regulating our planet's climate.",
            "Books are windows to different worlds, allowing us to explore new ideas, cultures, and perspectives without leaving our homes. Reading expands our minds.",
            "Music has the power to evoke emotions, bring people together, and express feelings that words alone cannot capture. It transcends language barriers.",
            "Science helps us understand the natural world through observation, experimentation, and analysis. It drives progress and improves our quality of life.",
            "Nature provides us with beauty, resources, and inspiration. Protecting the environment ensures that future generations can enjoy these gifts.",
            "Education opens doors to opportunities and empowers individuals to achieve their dreams. Knowledge is one of the most valuable assets we can acquire.",
            "Friendship is built on trust, respect, and mutual understanding. True friends support each other through both good times and challenges."
        ];

        // Arabic Text Samples
        this.textSamplesAR = [
            "البرمجة هي فن إخبار الكمبيوتر بما يجب فعله من خلال سلسلة من التعليمات. تتطلب المنطق والإبداع ومهارات حل المشكلات.",
            "التكنولوجيا غيرت الطريقة التي نتواصل ونعمل ونعيش بها. من الهواتف الذكية إلى الذكاء الاصطناعي، تستمر الابتكارات في تشكيل مستقبلنا.",
            "المحيط يغطي أكثر من سبعين بالمائة من سطح الأرض. يحتوي على أنواع لا حصر لها ويلعب دورًا crucial في تنظيم مناخ كوكبنا.",
            "الكتب هي نوافذ إلى عوالم مختلفة، مما يسمح لنا باستكشاف أفكار وثقافات ووجهات نظر جديدة دون مغادرة منازلنا. القراءة توسع عقولنا.",
            "الموسيقى لديها القدرة على إثارة المشاعر وجمع الناس معًا والتعبير عن المشاعر التي لا يمكن للكلمات وحدها التقاطها. تتجاوز الحواجز اللغوية.",
            "العلم يساعدنا على فهم العالم الطبيعي من خلال الملاحظة والتجريب والتحليل. يدفع التقدم ويحسن نوعية حياتنا.",
            "الطبيعة توفر لنا الجمال والموارد والإلهام. حماية البيئة تضمن أن الأجيال القادمة يمكنها الاستمتاع بهذه الهدايا.",
            "التعليم يفتح الأبواب للفرص ويمنح الأفراد القدرة على تحقيق أحلامهم. المعرفة هي واحدة من أكثر الأصول قيمة التي يمكننا اكتسابها.",
            "الصداقة مبنية على الثقة والاحترام والتفاهم المتبادل. الأصدقاء الحقيقيون يدعمون بعضهم البعض في الأوقات الجيدة والتحديات.",
            "اللغة العربية هي لغة جميلة وغنية بالمعاني. تعلمها يفتح آفاقًا جديدة للتواصل والفهم الثقافي."
        ];

        // Initialize
        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        this.currentLanguage = this.languageSelect.value;
        this.loadNewText();
        this.setupEventListeners();
        this.updateDisplay();
        this.updateLanguageDirection();
    }

    /**
     * Load a random text sample based on current language
     */
    loadNewText() {
        const samples = this.currentLanguage === 'ar' ? this.textSamplesAR : this.textSamplesEN;
        const randomIndex = Math.floor(Math.random() * samples.length);
        this.currentText = samples[randomIndex];
        this.currentIndex = 0;
        this.renderText();
    }

    /**
     * Update text direction based on language
     */
    updateLanguageDirection() {
        if (this.currentLanguage === 'ar') {
            this.textDisplay.classList.add('rtl');
            this.typingInput.classList.add('rtl');
        } else {
            this.textDisplay.classList.remove('rtl');
            this.typingInput.classList.remove('rtl');
        }
        this.moveCursorToEnd();
    }

    /**
     * Move cursor to the end of input
     */
    moveCursorToEnd() {
        if (this.typingInput) {
            const len = this.typingInput.value.length;
            this.typingInput.setSelectionRange(len, len);
        }
    }

    /**
     * Render the text with character states
     */
    renderText() {
        const chars = this.currentText.split('');
        const html = chars.map((char, index) => {
            let className = 'char';
            
            if (index === this.currentIndex) {
                className += ' current';
            } else if (index < this.currentIndex) {
                // Check if character was typed correctly
                const typedChar = this.typingInput.value[index] || '';
                className += typedChar === char ? ' correct' : ' incorrect';
            }
            
            // Handle special characters (spaces, newlines)
            if (char === ' ') {
                return `<span class="${className}">&nbsp;</span>`;
            }
            if (char === '\n') {
                return `<span class="${className}"><br></span>`;
            }
            
            return `<span class="${className}">${this.escapeHtml(char)}</span>`;
        }).join('');
        
        this.textDisplay.innerHTML = html;
    }

    /**
     * Escape HTML to prevent XSS
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Typing input handler
        this.typingInput.addEventListener('input', (e) => {
            this.handleInput(e);
        });

        // Prevent all editing keys (backspace, delete, arrow keys, etc.)
        this.typingInput.addEventListener('keydown', (e) => {
            // Prevent backspace, delete
            if (e.key === 'Backspace' || e.key === 'Delete') {
                e.preventDefault();
                return false;
            }

            // Prevent arrow keys
            if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
                e.preventDefault();
                return false;
            }

            // Prevent Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X, etc.
            if (e.ctrlKey || e.metaKey) {
                if (['a', 'c', 'v', 'x', 'z', 'y'].includes(e.key.toLowerCase())) {
                    e.preventDefault();
                    return false;
                }
            }

            // Prevent right-click context menu shortcuts
            if (e.key === 'F12' || (e.shiftKey && e.key === 'F10')) {
                e.preventDefault();
                return false;
            }
        });

        // Prevent paste
        this.typingInput.addEventListener('paste', (e) => {
            e.preventDefault();
            return false;
        });

        // Prevent context menu (right-click)
        this.typingInput.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            return false;
        });

        // Prevent text selection
        this.typingInput.addEventListener('selectstart', (e) => {
            e.preventDefault();
            return false;
        });

        // Keep cursor at the end (prevent moving cursor)
        this.typingInput.addEventListener('click', () => {
            this.moveCursorToEnd();
        });

        this.typingInput.addEventListener('focus', () => {
            this.moveCursorToEnd();
        });

        // Language selector change
        this.languageSelect.addEventListener('change', (e) => {
            this.currentLanguage = e.target.value;
            this.updateLanguageDirection();
            this.reset();
        });

        // Reset button
        this.resetBtn.addEventListener('click', () => {
            this.reset();
        });
    }

    /**
     * Handle user input
     */
    handleInput(e) {
        const inputValue = e.target.value;
        
        // Prevent deletion - only allow forward typing
        if (inputValue.length < this.lastInputLength) {
            // User tried to delete, restore previous value
            e.target.value = this.typingInput.value.substring(0, this.lastInputLength);
            return;
        }

        // Prevent typing beyond the text length
        if (inputValue.length > this.currentText.length) {
            e.target.value = inputValue.substring(0, this.currentText.length);
            return;
        }

        // Start timer on first keystroke
        if (!this.isTestActive && inputValue.length > 0) {
            this.startTest();
        }

        // If test is complete, prevent further typing
        if (this.isTestComplete) {
            e.target.value = e.target.value.substring(0, this.currentText.length);
            return;
        }

        // Update last input length
        this.lastInputLength = inputValue.length;

        // Update current index
        this.currentIndex = inputValue.length;
        
        // Update statistics
        this.updateStats(inputValue);
        
        // Render text with updated states
        this.renderText();
        
        // Move cursor to end after rendering
        setTimeout(() => {
            this.moveCursorToEnd();
        }, 0);
        
        // Check if test is complete
        if (this.currentIndex >= this.currentText.length) {
            this.completeTest();
        }
    }

    /**
     * Start the typing test
     */
    startTest() {
        this.isTestActive = true;
        this.startTime = Date.now();
        this.startTimer();
    }

    /**
     * Start the countdown timer
     */
    startTimer() {
        this.timerInterval = setInterval(() => {
            this.timeRemaining--;
            this.timerElement.textContent = this.timeRemaining;
            
            // Update WPM in real-time
            this.calculateWPM();
            
            // Check if time is up
            if (this.timeRemaining <= 0) {
                this.completeTest();
            }
        }, 1000);
    }

    /**
     * Update statistics based on current input
     */
    updateStats(inputValue) {
        this.totalKeystrokes = inputValue.length;
        
        // Count correct keystrokes
        let correct = 0;
        for (let i = 0; i < inputValue.length; i++) {
            if (inputValue[i] === this.currentText[i]) {
                correct++;
            }
        }
        this.correctKeystrokes = correct;
        
        // Update display
        this.updateDisplay();
    }

    /**
     * Calculate Words Per Minute (WPM)
     */
    calculateWPM() {
        if (!this.startTime || this.totalKeystrokes === 0) {
            return 0;
        }
        
        const elapsedMinutes = (Date.now() - this.startTime) / 60000; // Convert to minutes
        const charactersTyped = this.totalKeystrokes;
        
        // WPM = (characters typed / 5) / time in minutes
        const wpm = Math.round((charactersTyped / 5) / elapsedMinutes);
        
        // If time is up, use remaining time for calculation
        if (this.timeRemaining <= 0) {
            const totalTimeMinutes = 60 / 60; // 60 seconds = 1 minute
            return Math.round((charactersTyped / 5) / totalTimeMinutes);
        }
        
        return wpm >= 0 ? wpm : 0;
    }

    /**
     * Calculate accuracy percentage
     */
    calculateAccuracy() {
        if (this.totalKeystrokes === 0) {
            return 100;
        }
        
        const accuracy = Math.round((this.correctKeystrokes / this.totalKeystrokes) * 100);
        return accuracy >= 0 ? accuracy : 0;
    }

    /**
     * Update the display with current statistics
     */
    updateDisplay() {
        const wpm = this.calculateWPM();
        const accuracy = this.calculateAccuracy();
        
        this.wpmElement.textContent = wpm;
        this.accuracyElement.textContent = `${accuracy}%`;
        this.charactersElement.textContent = this.totalKeystrokes;
    }

    /**
     * Complete the typing test
     */
    completeTest() {
        if (this.isTestComplete) {
            return;
        }
        
        this.isTestComplete = true;
        this.isTestActive = false;
        
        // Stop the timer
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        
        // Disable input
        this.typingInput.disabled = true;
        this.typingInput.style.cursor = 'not-allowed';
        
        // Final statistics update
        this.updateDisplay();
        
        // Show completion message
        this.showCompletionMessage();
    }

    /**
     * Show completion modal
     */
    showCompletionMessage() {
        const wpm = this.calculateWPM();
        const accuracy = this.calculateAccuracy();
        const charactersTyped = this.totalKeystrokes;

        // Create modal overlay
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay show';

        // Create modal content
        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content';

        modalContent.innerHTML = `
            <div class="modal-header">
                <h2 class="modal-title">Test Complete!</h2>
                <button class="close-btn" onclick="this.closest('.modal-overlay').remove()">×</button>
            </div>
            <div class="modal-body">
                <div class="final-stats">
                    <div class="final-stat-item">
                        <span class="final-stat-label">WPM</span>
                        <span class="final-stat-value">${wpm}</span>
                    </div>
                    <div class="final-stat-item">
                        <span class="final-stat-label">Accuracy</span>
                        <span class="final-stat-value">${accuracy}%</span>
                    </div>
                    <div class="final-stat-item">
                        <span class="final-stat-label">Characters</span>
                        <span class="final-stat-value">${charactersTyped}</span>
                    </div>
                    <div class="final-stat-item">
                        <span class="final-stat-label">Time</span>
                        <span class="final-stat-value">60s</span>
                    </div>
                </div>
                <div class="performance-message">
                    ${this.getPerformanceMessage(wpm, accuracy)}
                </div>
            </div>
            <div class="modal-footer">
                <button class="modal-btn cancel-btn" onclick="this.closest('.modal-overlay').remove()">
                    <span class="btn-icon">✗</span>
                    <span>Cancel</span>
                </button>
                <button class="modal-btn share-btn" onclick="location.reload()">
                    <span class="btn-icon">↻</span>
                    <span>Try Again</span>
                </button>
            </div>
        `;

        modalOverlay.appendChild(modalContent);
        document.body.appendChild(modalOverlay);
    }

    /**
     * Get performance message based on WPM and accuracy
     */
    getPerformanceMessage(wpm, accuracy) {
        let message = '';
        let color = '';

        if (wpm >= 80 && accuracy >= 95) {
            message = '🎉 Excellent! You\'re a typing master!';
            color = '#00ff88';
        } else if (wpm >= 60 && accuracy >= 90) {
            message = '👍 Great job! Keep practicing!';
            color = '#00d9ff';
        } else if (wpm >= 40 && accuracy >= 80) {
            message = '👌 Good work! You can do better!';
            color = '#b794f6';
        } else if (wpm >= 20 && accuracy >= 70) {
            message = '📚 Keep practicing to improve!';
            color = '#ffa500';
        } else {
            message = '💪 Don\'t give up! Practice makes perfect!';
            color = '#ff6b66';
        }

        return `<p style="color: ${color}; font-weight: 600;">${message}</p>`;
    }

    /**
     * Reset the test
     */
    reset() {
        // Clear intervals
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        
        // Reset state
        this.currentIndex = 0;
        this.startTime = null;
        this.timeRemaining = 60;
        this.totalKeystrokes = 0;
        this.correctKeystrokes = 0;
        this.isTestActive = false;
        this.isTestComplete = false;
        this.lastInputLength = 0;
        
        // Clear input
        this.typingInput.value = '';
        this.typingInput.disabled = false;
        this.typingInput.style.cursor = 'text';
        this.typingInput.focus();
        
        // Load new text
        this.loadNewText();
        
        // Update display
        this.updateDisplay();
        this.timerElement.textContent = this.timeRemaining;
    }
}

// ============================================
// INITIALIZE APPLICATION
// ============================================

// ============================================
// INTERACTIVE BACKGROUND CANVAS ANIMATION
// ============================================

class InteractiveBackground {
    constructor() {
        this.canvas = document.getElementById('background-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.mouse = { x: 0, y: 0 };
        this.stars = [];
        
        this.init();
    }

    init() {
        this.resize();
        this.createStars();
        this.setupEventListeners();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        // Recreate stars on resize
        this.createStars();
    }

    createStars() {
        this.stars = [];
        // زيادة عدد النجوم بشكل كبير
        const starCount = Math.floor((this.canvas.width * this.canvas.height) / 3000);
        
        // ألوان متناسقة - لوحة زرقاء/سماوية/بنفسجية
        const starColors = [
            { main: '#E0F2FE', glow: 'rgba(224, 242, 254, 0.9)' },      // Light Blue
            { main: '#BAE6FD', glow: 'rgba(186, 230, 253, 0.9)' },      // Sky Blue
            { main: '#7DD3FC', glow: 'rgba(125, 211, 252, 0.9)' },     // Bright Sky Blue
            { main: '#38BDF8', glow: 'rgba(56, 189, 248, 0.9)' },      // Cyan Blue
            { main: '#00D9FF', glow: 'rgba(0, 217, 255, 0.9)' },        // Bright Cyan
            { main: '#60A5FA', glow: 'rgba(96, 165, 250, 0.9)' },      // Blue
            { main: '#818CF8', glow: 'rgba(129, 140, 248, 0.9)' },     // Indigo
            { main: '#A78BFA', glow: 'rgba(167, 139, 250, 0.9)' },      // Purple
            { main: '#C4B5FD', glow: 'rgba(196, 181, 253, 0.9)' },     // Light Purple
            { main: '#DDD6FE', glow: 'rgba(221, 214, 254, 0.9)' }       // Very Light Purple
        ];

        for (let i = 0; i < starCount; i++) {
            const isBright = Math.random() < 0.12; // 12% bright stars
            // توزيع الألوان بشكل متدرج - ألوان فاتحة أكثر
            const colorIndex = Math.floor(Math.random() * starColors.length);
            const starColor = starColors[colorIndex];
            
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: isBright ? 2 + Math.random() * 2 : 0.5 + Math.random() * 1.5,
                baseSize: isBright ? 2 + Math.random() * 2 : 0.5 + Math.random() * 1.5,
                color: starColor.main,
                glowColor: starColor.glow,
                twinkleSpeed: 0.02 + Math.random() * 0.03,
                twinklePhase: Math.random() * Math.PI * 2,
                brightness: 0.7 + Math.random() * 0.3,
                isBright: isBright,
                originalX: 0,
                originalY: 0
            });
            
            // Store original position
            this.stars[i].originalX = this.stars[i].x;
            this.stars[i].originalY = this.stars[i].y;
        }
    }

    setupEventListeners() {
        window.addEventListener('resize', () => {
            this.resize();
        });

        document.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }

    drawStar(star) {
        this.ctx.save();
        
        // Calculate twinkle effect
        const twinkle = Math.sin(star.twinklePhase) * 0.3 + 0.7;
        star.twinklePhase += star.twinkleSpeed;
        
        // Mouse interaction - stars glow brighter near mouse
        const dx = star.x - this.mouse.x;
        const dy = star.y - this.mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 150;
        let mouseGlow = 1;
        
        if (distance < maxDistance) {
            mouseGlow = 1 + (1 - distance / maxDistance) * 2; // Glow up to 3x brighter
            // Stars slightly move toward mouse (subtle attraction)
            const force = (1 - distance / maxDistance) * 0.5;
            const angle = Math.atan2(dy, dx);
            star.x = star.originalX - Math.cos(angle) * force * 20;
            star.y = star.originalY - Math.sin(angle) * force * 20;
        } else {
            // Return to original position
            star.x += (star.originalX - star.x) * 0.1;
            star.y += (star.originalY - star.y) * 0.1;
        }
        
        const currentSize = star.size * twinkle * mouseGlow * star.brightness;
        const glowSize = currentSize * (star.isBright ? 4 : 2);
        
        // Draw glow
        this.ctx.globalAlpha = (0.3 + twinkle * 0.2) * mouseGlow * star.brightness;
        const glowGradient = this.ctx.createRadialGradient(
            star.x, star.y, 0,
            star.x, star.y, glowSize
        );
        glowGradient.addColorStop(0, star.glowColor);
        glowGradient.addColorStop(0.5, star.glowColor.replace('0.9', '0.4').replace('0.8', '0.3'));
        glowGradient.addColorStop(1, star.glowColor.replace('0.9', '0').replace('0.8', '0'));
        this.ctx.fillStyle = glowGradient;
        this.ctx.fillRect(star.x - glowSize, star.y - glowSize, glowSize * 2, glowSize * 2);
        
        // Draw star core
        this.ctx.globalAlpha = (0.8 + twinkle * 0.2) * mouseGlow * star.brightness;
        this.ctx.fillStyle = star.color;
        this.ctx.shadowBlur = star.isBright ? 15 : 8;
        this.ctx.shadowColor = star.glowColor;
        this.ctx.beginPath();
        this.ctx.arc(star.x, star.y, currentSize, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Draw cross pattern for bright stars
        if (star.isBright && mouseGlow > 1.5) {
            this.ctx.strokeStyle = star.color;
            this.ctx.lineWidth = 0.5;
            this.ctx.globalAlpha = 0.6 * mouseGlow;
            this.ctx.beginPath();
            this.ctx.moveTo(star.x - currentSize * 2, star.y);
            this.ctx.lineTo(star.x + currentSize * 2, star.y);
            this.ctx.moveTo(star.x, star.y - currentSize * 2);
            this.ctx.lineTo(star.x, star.y + currentSize * 2);
            this.ctx.stroke();
        }
        
        this.ctx.restore();
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw all stars
        this.stars.forEach(star => this.drawStar(star));
        
        requestAnimationFrame(() => this.animate());
    }
}

// ============================================
// INITIALIZE APPLICATION
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize interactive background
    const background = new InteractiveBackground();
    
    // Initialize typing test
    const typingTest = new TypingSpeedTest();
    
    // Focus on input when page loads
    document.getElementById('typing-input').focus();
});
