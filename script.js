// Initialization: Fetch or set up local user storage database
if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify({}));
}

// Helper function to load registered users from localStorage
function getUsers() {
    return JSON.parse(localStorage.getItem('users'));
}

// Helper function to save users back to localStorage
function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

// Display flash notification alerts with theme enhancements
let alertTimeout;
function showAlert(message, type = 'danger') {
    const alertContainer = document.getElementById('alert-container');
    const alertMessage = document.getElementById('alert-message');
    
    alertMessage.className = `alert alert-${type}`;
    alertMessage.innerText = message;
    alertContainer.style.display = 'block';

    // Clear previous timeout
    if (alertTimeout) {
        clearTimeout(alertTimeout);
    }

    // Auto-hide alert after 4 seconds
    alertTimeout = setTimeout(() => {
        alertContainer.style.display = 'none';
    }, 4000);

    // Apply special theme responses
    if (type === 'danger') {
        triggerScreenShake(300); // Shake screen on error
    }
}

// Routing & View Switcher (Login, Register, Dashboard)
function navigateTo(viewName) {
    // Hide all active views
    document.querySelectorAll('.card.active').forEach(el => el.classList.remove('active'));
    
    // Check authentication guards
    if (viewName === 'dashboard') {
        const loggedInUser = sessionStorage.getItem('loggedInUser');
        if (!loggedInUser) {
            showAlert('Access Denied. Terminal Locked.', 'danger');
            navigateTo('login');
            return;
        }
        document.getElementById('welcome-message').innerText = `Access Granted: Welcome, Agent ${loggedInUser}`;
        document.title = 'Wayne Enterprises - Secured Mainframe';
    } else if (viewName === 'login') {
        document.title = 'Wayne Enterprises - Logon Terminal';
    } else if (viewName === 'register') {
        document.title = 'Wayne Enterprises - Secure Encryption Gen';
    }

    // Show active card
    const activeCard = document.getElementById(`${viewName}-view`);
    if (activeCard) {
        activeCard.classList.add('active');
    }
}

// Synthesize an epic thunder crack sound purely via Web Audio API
function playThunderSound() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    
    // Create random noise for crackling static
    const bufferSize = ctx.sampleRate * 2.0; // 2 seconds
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2.0 - 1.0;
    }
    
    const noiseNode = ctx.createBufferSource();
    noiseNode.buffer = buffer;
    
    // Main low frequency rumble (bass sawtooth)
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(95, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(15, ctx.currentTime + 1.8);
    
    // Lowpass filter for the rumble
    const lpFilter = ctx.createBiquadFilter();
    lpFilter.type = 'lowpass';
    lpFilter.frequency.setValueAtTime(140, ctx.currentTime);
    lpFilter.frequency.exponentialRampToValueAtTime(20, ctx.currentTime + 1.8);
    
    // Bandpass filter for the static crackle
    const bpFilter = ctx.createBiquadFilter();
    bpFilter.type = 'bandpass';
    bpFilter.frequency.setValueAtTime(260, ctx.currentTime);
    bpFilter.Q.setValueAtTime(1.5, ctx.currentTime);
    
    // Gain nodes
    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(0.65, ctx.currentTime);
    oscGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.9);
    
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.35, ctx.currentTime);
    // crackle spikes
    noiseGain.gain.setValueAtTime(0.55, ctx.currentTime + 0.05);
    noiseGain.gain.setValueAtTime(0.12, ctx.currentTime + 0.12);
    noiseGain.gain.setValueAtTime(0.45, ctx.currentTime + 0.18);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.4);
    
    // Connections
    osc.connect(lpFilter);
    lpFilter.connect(oscGain);
    oscGain.connect(ctx.destination);
    
    noiseNode.connect(bpFilter);
    bpFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    
    // Play
    osc.start();
    osc.stop(ctx.currentTime + 2.0);
    noiseNode.start();
    noiseNode.stop(ctx.currentTime + 2.0);
}

// Trigger Screen Shake
function triggerScreenShake(duration = 400) {
    document.body.classList.remove('shake-active');
    void document.body.offsetWidth; // Trigger reflow
    document.body.classList.add('shake-active');
    setTimeout(() => {
        document.body.classList.remove('shake-active');
    }, duration);
}

// Trigger Lightning Screen Flash
function triggerLightningFlash() {
    const flash = document.getElementById('lightning-flash');
    if (!flash) return;
    flash.classList.remove('flash-active');
    void flash.offsetWidth; // Trigger reflow
    flash.classList.add('flash-active');
    setTimeout(() => {
        flash.classList.remove('flash-active');
    }, 400);
}



// ==========================================================================
// BACKGROUND CANVAS SIMULATION (GOTHAM RAIN, FOG, & MOUSE BAT-SIGNAL)
// ==========================================================================
let canvas, ctx, animationFrameId;
const raindrops = [];
const mistParticles = [];


// Mouse coordinates for tracking searchlight
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 3;
let currentX = window.innerWidth / 2;
let currentY = window.innerHeight / 3;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

class RaindropParticle {
    constructor(w, h) {
        this.canvasWidth = w;
        this.canvasHeight = h;
        this.reset();
        this.y = Math.random() * h;
    }
    
    reset() {
        this.x = Math.random() * this.canvasWidth;
        this.y = -20;
        this.length = Math.random() * 18 + 12;
        this.speedY = Math.random() * 8 + 10; // Rapid drop
        this.speedX = -1.2; // Slanted fall
        this.opacity = Math.random() * 0.2 + 0.08;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        if (this.y > this.canvasHeight + 20 || this.x < -20) {
            this.reset();
        }
    }
    
    draw(cContext) {
        cContext.save();
        cContext.strokeStyle = `rgba(174, 207, 238, ${this.opacity})`;
        cContext.lineWidth = 1;
        cContext.beginPath();
        cContext.moveTo(this.x, this.y);
        cContext.lineTo(this.x + this.speedX * 0.5, this.y + this.length);
        cContext.stroke();
        cContext.restore();
    }
}

class MistParticle {
    constructor(w, h) {
        this.canvasWidth = w;
        this.canvasHeight = h;
        this.reset();
        this.x = Math.random() * w;
    }
    
    reset() {
        this.x = -150;
        this.y = Math.random() * this.canvasHeight * 0.8;
        this.radius = Math.random() * 90 + 70;
        this.speedX = Math.random() * 0.2 + 0.06; // Slow drifting fog
        this.opacity = Math.random() * 0.05 + 0.015;
    }
    
    update() {
        this.x += this.speedX;
        if (this.x > this.canvasWidth + 150) {
            this.reset();
        }
    }
    
    draw(cContext) {
        cContext.save();
        cContext.fillStyle = `rgba(22, 26, 33, ${this.opacity})`;
        cContext.beginPath();
        cContext.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        cContext.fill();
        cContext.restore();
    }
}

// Generate jagged lightning path
function generateLightningPath(startX, startY, endX, endY, segmentsCount) {
    const path = [];
    let currX = startX;
    let currY = startY;
    
    const dx = (endX - startX) / segmentsCount;
    const dy = (endY - startY) / segmentsCount;
    
    path.push({ x: currX, y: currY });
    
    for (let i = 1; i < segmentsCount; i++) {
        const offset = 25;
        const randX = currX + dx + (Math.random() * offset * 2 - offset);
        const randY = currY + dy + (Math.random() * offset - offset * 0.15); // Mostly down
        
        path.push({ x: randX, y: randY });
        currX = randX;
        currY = randY;
    }
    
    path.push({ x: endX, y: endY });
    return path;
}

// Load Batman Logo Image for Canvas projection spot
const batImage = new Image();
batImage.src = 'Batman-Logo-2000.png';

// Canvas-based Bat Logo drawing sequence
function drawBatSilhouette(cContext, cx, cy, scale) {
    if (!batImage.complete || batImage.naturalWidth === 0) {
        cContext.save();
        cContext.translate(cx, cy);
        cContext.beginPath();
        cContext.arc(0, 0, scale * 30, 0, Math.PI * 2);
        cContext.fill();
        cContext.restore();
        return;
    }
    cContext.save();
    cContext.translate(cx, cy);
    cContext.scale(scale * 1.5, scale * 1.5);
    
    // Draw the image centered at (0, 0)
    const w = 110;
    const h = 50;
    cContext.drawImage(batImage, -w / 2, -h / 2, w, h);
    cContext.restore();
}


function initCanvasFX() {
    canvas = document.getElementById('fx-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    // Spawn Gotham rain
    const rainCount = 180;
    for (let i = 0; i < rainCount; i++) {
        raindrops.push(new RaindropParticle(canvas.width, canvas.height));
    }

    // Spawn drifting mist/fog clouds
    const mistCount = 12;
    for (let i = 0; i < mistCount; i++) {
        mistParticles.push(new MistParticle(canvas.width, canvas.height));
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 1. Draw Mist/Clouds
        for (let i = 0; i < mistParticles.length; i++) {
            mistParticles[i].update();
            mistParticles[i].draw(ctx);
        }

        // 2. Draw Interactive Bat-Signal Searchlight (White Beam)
        const sourceX = canvas.width * 0.82;
        const sourceY = canvas.height * 0.76;
        
        // Smooth mouse target interpolation
        currentX += (mouseX - currentX) * 0.08;
        currentY += (mouseY - currentY) * 0.08;

        // Draw Searchlight Light Cone (White/Grey)
        const coneGrad = ctx.createLinearGradient(sourceX, sourceY, currentX, currentY);
        coneGrad.addColorStop(0, 'rgba(255, 255, 255, 0.005)');
        coneGrad.addColorStop(0.4, 'rgba(255, 255, 255, 0.03)');
        coneGrad.addColorStop(1, 'rgba(255, 255, 255, 0.12)');
        
        ctx.save();
        ctx.beginPath();
        const beamAngle = Math.atan2(currentY - sourceY, currentX - sourceX);
        ctx.moveTo(sourceX, sourceY);
        ctx.lineTo(currentX - Math.sin(beamAngle) * 55, currentY + Math.cos(beamAngle) * 55);
        ctx.lineTo(currentX + Math.sin(beamAngle) * 55, currentY - Math.cos(beamAngle) * 55);
        ctx.closePath();
        ctx.fillStyle = coneGrad;
        ctx.fill();
        ctx.restore();

        // Draw Signal Projector Spot & Bat Silhouette (White Glow)
        ctx.save();
        ctx.shadowColor = 'rgba(255, 255, 255, 0.75)';
        ctx.shadowBlur = 18;
        
        const spotGlow = ctx.createRadialGradient(currentX, currentY, 3, currentX, currentY, 55);
        spotGlow.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
        spotGlow.addColorStop(0.6, 'rgba(255, 255, 255, 0.25)');
        spotGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = spotGlow;
        ctx.beginPath();
        ctx.arc(currentX, currentY, 55, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Draw Black Bat symbol shadow in projection spot
        ctx.save();
        ctx.fillStyle = 'rgba(8, 9, 13, 0.9)';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
        ctx.shadowBlur = 8;
        drawBatSilhouette(ctx, currentX, currentY, 0.85);
        ctx.restore();

        // 3. Draw Rain drops
        for (let i = 0; i < raindrops.length; i++) {
            raindrops[i].update();
            raindrops[i].draw(ctx);
        }
        
        animationFrameId = requestAnimationFrame(animate);
    }
    
    animate();
}

// Handle Account Registration
document.getElementById('register-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const usernameInput = document.getElementById('register-username').value.trim();
    const passwordInput = document.getElementById('register-password').value;
    const confirmPasswordInput = document.getElementById('register-confirm-password').value;

    if (!usernameInput || !passwordInput) {
        showAlert('Acquisition details incomplete.', 'danger');
        return;
    }

    if (passwordInput !== confirmPasswordInput) {
        showAlert('Cryptographic keys do not match.', 'danger');
        return;
    }

    const users = getUsers();

    if (users[usernameInput]) {
        showAlert('Username already registered in database.', 'danger');
        return;
    }

    // Save user profile
    users[usernameInput] = { password: passwordInput };
    saveUsers(users);

    showAlert('Cryptographic key established successfully! Please login.', 'success');
    
    // Reset form and navigate to login
    document.getElementById('register-form').reset();
    navigateTo('login');
});

// Handle Login Auth check
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const usernameInput = document.getElementById('login-username').value.trim();
    const passwordInput = document.getElementById('login-password').value;

    const users = getUsers();

    // Check if username exists and the password matches
    if (users[usernameInput] && users[usernameInput].password === passwordInput) {
        // Save user in sessionStorage to mark active session
        sessionStorage.setItem('loggedInUser', usernameInput);
        showAlert('Access granted. Welcome back, Agent.', 'success');
        
        document.getElementById('login-form').reset();
        navigateTo('dashboard');
    } else {
        showAlert('Access Denied: Key code mismatch.', 'danger');
    }
});

// Handle Logout Action
document.getElementById('logout-btn').addEventListener('click', function() {
    sessionStorage.removeItem('loggedInUser');
    showAlert('Session terminated. Mainframe locks activated.', 'success');
    navigateTo('login');
});

// Initial App Load Authentication Guard
window.addEventListener('DOMContentLoaded', () => {
    // Start background simulation immediately on load
    initCanvasFX();
    
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    if (loggedInUser) {
        navigateTo('dashboard');
    } else {
        navigateTo('login');
    }
});
