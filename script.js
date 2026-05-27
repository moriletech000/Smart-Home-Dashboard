// ===================================
// Smart Home Dashboard - JavaScript
// Interactive Features & Chart
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // Temperature Control
    // ===================================
    
    const tempDisplay = document.querySelector('.temp-number');
    const tempBtnMinus = document.querySelectorAll('.temp-btn')[0];
    const tempBtnPlus = document.querySelectorAll('.temp-btn')[1];
    const tempRing = document.querySelector('.temp-ring circle:last-child');
    
    if (tempDisplay && tempBtnMinus && tempBtnPlus && tempRing) {
        let currentTemp = 25;
        const minTemp = 5;
        const maxTemp = 35;
        
        function updateTemperature(newTemp) {
            if (newTemp >= minTemp && newTemp <= maxTemp) {
                currentTemp = newTemp;
                tempDisplay.textContent = currentTemp;
                
                // Update ring progress
                const percentage = (currentTemp - minTemp) / (maxTemp - minTemp);
                const circumference = 2 * Math.PI * 80;
                const offset = circumference - (percentage * circumference);
                tempRing.style.strokeDashoffset = offset;
                
                // Add pulse animation
                tempDisplay.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    tempDisplay.style.transform = 'scale(1)';
                }, 200);
            }
        }
        
        tempBtnMinus.addEventListener('click', () => {
            updateTemperature(currentTemp - 1);
        });
        
        tempBtnPlus.addEventListener('click', () => {
            updateTemperature(currentTemp + 1);
        });
    }
    
    // ===================================
    // Device Card Interactions
    // ===================================
    
    const deviceCards = document.querySelectorAll('.device-card');
    
    deviceCards.forEach(card => {
        const toggle = card.querySelector('.toggle-switch input');
        const status = card.querySelector('.device-status');
        
        if (toggle && status) {
            toggle.addEventListener('change', function() {
                if (this.checked) {
                    card.classList.add('active');
                    status.textContent = 'ON';
                    
                    // Add activation animation
                    card.style.transform = 'scale(1.05)';
                    setTimeout(() => {
                        card.style.transform = '';
                    }, 300);
                } else {
                    card.classList.remove('active');
                    status.textContent = 'OFF';
                }
            });
        }
    });
    
    // ===================================
    // Mini Device Cards
    // ===================================
    
    const miniDeviceCards = document.querySelectorAll('.mini-device-card');
    
    miniDeviceCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.mini-toggle')) {
                const toggle = this.querySelector('.mini-toggle input');
                if (toggle) {
                    toggle.checked = !toggle.checked;
                    
                    // Add click animation
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 150);
                }
            }
        });
    });
    
    // ===================================
    // Power Consumption Chart
    // ===================================
    
    const canvas = document.getElementById('powerChart');
    
    if (canvas) {
        const ctx = canvas.getContext('2d');
        
        // Set canvas size
        canvas.width = canvas.offsetWidth * 2;
        canvas.height = canvas.offsetHeight * 2;
        ctx.scale(2, 2);
        
        const width = canvas.offsetWidth;
        const height = canvas.offsetHeight;
    
    // Chart data (representing power consumption over time)
    const dataPoints = [
        { x: 0, y: 0.4 },
        { x: 0.1, y: 0.35 },
        { x: 0.2, y: 0.5 },
        { x: 0.3, y: 0.45 },
        { x: 0.4, y: 0.6 },
        { x: 0.5, y: 0.55 },
        { x: 0.6, y: 0.7 },
        { x: 0.7, y: 0.65 },
        { x: 0.8, y: 0.75 },
        { x: 0.9, y: 0.8 },
        { x: 1, y: 0.73 }
    ];
    
    // Draw gradient fill
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, 'rgba(255, 199, 44, 0.4)');
    gradient.addColorStop(0.5, 'rgba(255, 217, 90, 0.2)');
    gradient.addColorStop(1, 'rgba(255, 246, 214, 0.05)');
    
    // Draw filled area
    ctx.beginPath();
    ctx.moveTo(0, height);
    
    dataPoints.forEach(point => {
        const x = point.x * width;
        const y = height - (point.y * height);
        ctx.lineTo(x, y);
    });
    
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // Draw line
    ctx.beginPath();
    dataPoints.forEach((point, index) => {
        const x = point.x * width;
        const y = height - (point.y * height);
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.strokeStyle = '#FFC72C';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    
    // Draw data points
    dataPoints.forEach(point => {
        const x = point.x * width;
        const y = height - (point.y * height);
        
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#FFC72C';
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 199, 44, 0.3)';
        ctx.lineWidth = 2;
        ctx.stroke();
    });
    }
    
    // ===================================
    // Smooth Hover Effects
    // ===================================
    
    const hoverElements = document.querySelectorAll('.device-card, .mini-device-card, .member, .nav-item');
    
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
    
    // ===================================
    // Notification Badge Animation
    // ===================================
    
    const notificationBadge = document.querySelector('.notification-badge');
    
    if (notificationBadge) {
        setInterval(() => {
            notificationBadge.style.animation = 'none';
            setTimeout(() => {
                notificationBadge.style.animation = 'pulse 2s ease-in-out infinite';
            }, 10);
        }, 5000);
    }
    
    // Add pulse animation to CSS dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0%, 100% {
                transform: scale(1);
                opacity: 1;
            }
            50% {
                transform: scale(1.2);
                opacity: 0.8;
            }
        }
    `;
    document.head.appendChild(style);
    
    // ===================================
    // Time-based Greeting
    // ===================================
    
    function updateGreeting() {
        const hour = new Date().getHours();
        const greetingElement = document.querySelector('.greeting-content h1');
        
        if (greetingElement) {
            let greeting = 'Hello';
            
            if (hour >= 5 && hour < 12) {
                greeting = 'Good Morning';
            } else if (hour >= 12 && hour < 17) {
                greeting = 'Good Afternoon';
            } else if (hour >= 17 && hour < 22) {
                greeting = 'Good Evening';
            } else {
                greeting = 'Good Night';
            }
            
            greetingElement.textContent = `${greeting}, Scarlett!`;
        }
    }
    
    updateGreeting();
    
    // ===================================
    // Parallax Effect on Scroll - DISABLED
    // ===================================
    
    // Parallax effect removed for more professional, stable layout
    
    // ===================================
    // Device Status Summary
    // ===================================
    
    function updateDeviceStatus() {
        const activeDevices = document.querySelectorAll('.device-card.active').length;
        const totalDevices = document.querySelectorAll('.device-card').length;
        
        if (totalDevices > 0) {
            const percentage = Math.round((activeDevices / totalDevices) * 100);
            
            // Update any status displays
            const statusElements = document.querySelectorAll('.room-selector span');
            if (statusElements.length > 1) {
                statusElements[0].textContent = `${percentage}%`;
            }
        }
    }
    
    // Update status on page load
    updateDeviceStatus();
    
    // Update status when toggles change
    document.querySelectorAll('.toggle-switch input').forEach(toggle => {
        toggle.addEventListener('change', updateDeviceStatus);
    });
    
    // ===================================
    // Smooth Transitions on Load
    // ===================================
    
    const animatedElements = document.querySelectorAll('.device-card, .widget, .greeting-card');
    
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // ===================================
    // Console Welcome Message
    // ===================================
    
    console.log('%c🏠 Smart Home Dashboard', 'font-size: 20px; font-weight: bold; color: #FFC72C;');
    console.log('%cSun Yellow Theme - Premium Glassmorphism Design', 'font-size: 12px; color: #F5B700;');
    console.log('%cBuilt with ❤️ for modern smart living', 'font-size: 10px; color: #2B2B2B;');
    
});

// ===================================
// Resize Handler for Chart
// ===================================

window.addEventListener('resize', () => {
    const canvas = document.getElementById('powerChart');
    if (canvas) {
        // Redraw chart on resize
        const event = new Event('DOMContentLoaded');
        document.dispatchEvent(event);
    }
});