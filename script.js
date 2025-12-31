class WeatherMonitor {
    constructor() {
        this.apiKey = 'demo'; // Replace with actual API key
        this.currentLocation = null;
        this.settings = {
            tempUnit: 'celsius',
            windUnit: 'kmh',
            refreshInterval: 300000 // 5 minutes
        };
        this.refreshTimer = null;
        this.temperatureChart = null;
        
        this.init();
    }

    init() {
        this.loadSettings();
        this.setupEventListeners();
        this.updateTime();
        this.loadDemoData(); // Load demo data initially
        this.startAutoRefresh();
        
        // Update time every minute
        setInterval(() => this.updateTime(), 60000);
    }

    setupEventListeners() {
        // Search functionality
        document.getElementById('searchBtn').addEventListener('click', () => this.searchLocation());
        document.getElementById('locationInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.searchLocation();
        });
        document.getElementById('locationBtn').addEventListener('click', () => this.getCurrentLocation());

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());

        // Settings modal
        document.getElementById('settingsBtn').addEventListener('click', () => this.openSettings());
        document.querySelector('.close-btn').addEventListener('click', () => this.closeSettings());
        document.getElementById('settingsModal').addEventListener('click', (e) => {
            if (e.target.id === 'settingsModal') this.closeSettings();
        });

        // Forecast tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Settings changes
        document.querySelectorAll('input[name="tempUnit"]').forEach(input => {
            input.addEventListener('change', () => this.updateSettings());
        });
        document.getElementById('windUnit').addEventListener('change', () => this.updateSettings());
        document.getElementById('refreshInterval').addEventListener('change', () => this.updateSettings());
    }

    async searchLocation() {
        const query = document.getElementById('locationInput').value.trim();
        if (!query) return;

        this.showLoading();
        
        // Demo: simulate API call
        setTimeout(() => {
            this.currentLocation = {
                name: query,
                lat: 40.7128,
                lon: -74.0060
            };
            this.loadDemoData();
            this.hideLoading();
        }, 1000);
    }

    getCurrentLocation() {
        if (!navigator.geolocation) {
            alert('Geolocation is not supported by this browser.');
            return;
        }

        this.showLoading();
        navigator.geolocation.getCurrentPosition(
            (position) => {
                this.currentLocation = {
                    name: 'Current Location',
                    lat: position.coords.latitude,
                    lon: position.coords.longitude
                };
                this.loadDemoData();
                this.hideLoading();
            },
            (error) => {
                console.error('Error getting location:', error);
                alert('Unable to get your location. Please search manually.');
                this.hideLoading();
            }
        );
    }

    loadDemoData() {
        // Demo weather data
        const demoData = {
            location: this.currentLocation?.name || 'New York',
            current: {
                temp: 22,
                feelsLike: 25,
                description: 'Partly Cloudy',
                icon: '⛅',
                humidity: 65,
                windSpeed: 12,
                pressure: 1013,
                visibility: 10,
                uvIndex: 6,
                aqi: 42
            },
            hourly: this.generateHourlyForecast(),
            daily: this.generateDailyForecast(),
            alerts: []
        };

        this.updateCurrentWeather(demoData);
        this.updateForecast(demoData);
        this.updateAirQuality(demoData.current.aqi);
        this.updateUVIndex(demoData.current.uvIndex);
        this.updateAlerts(demoData.alerts);
        this.createTemperatureChart(demoData.hourly);
    }

    generateHourlyForecast() {
        const hours = [];
        const baseTemp = 22;
        const icons = ['☀️', '⛅', '🌤️', '🌦️', '⛈️'];
        
        for (let i = 0; i < 24; i++) {
            const hour = new Date();
            hour.setHours(hour.getHours() + i);
            
            hours.push({
                time: hour.getHours(),
                temp: Math.round(baseTemp + Math.sin(i * 0.3) * 5 + Math.random() * 3),
                icon: icons[Math.floor(Math.random() * icons.length)],
                description: 'Partly cloudy'
            });
        }
        
        return hours;
    }

    generateDailyForecast() {
        const days = [];
        const dayNames = ['Today', 'Tomorrow', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        const icons = ['☀️', '⛅', '🌤️', '🌦️', '⛈️', '🌨️'];
        
        for (let i = 0; i < 7; i++) {
            days.push({
                day: dayNames[i] || new Date(Date.now() + i * 24 * 60 * 60 * 1000).toLocaleDateString('en', { weekday: 'long' }),
                icon: icons[Math.floor(Math.random() * icons.length)],
                high: Math.round(25 + Math.random() * 10),
                low: Math.round(15 + Math.random() * 8),
                description: 'Partly cloudy',
                humidity: Math.round(50 + Math.random() * 30),
                windSpeed: Math.round(5 + Math.random() * 15)
            });
        }
        
        return days;
    }

    updateCurrentWeather(data) {
        document.getElementById('currentLocation').textContent = data.location;
        document.getElementById('currentTemp').textContent = `${data.current.temp}°${this.settings.tempUnit === 'celsius' ? 'C' : 'F'}`;
        document.getElementById('feelsLike').textContent = `Feels like ${data.current.feelsLike}°${this.settings.tempUnit === 'celsius' ? 'C' : 'F'}`;
        document.getElementById('weatherDescription').textContent = data.current.description;
        document.getElementById('weatherIcon').textContent = data.current.icon;
        document.getElementById('humidity').textContent = `${data.current.humidity}%`;
        document.getElementById('windSpeed').textContent = `${data.current.windSpeed} ${this.getWindUnit()}`;
        document.getElementById('pressure').textContent = `${data.current.pressure} hPa`;
        document.getElementById('visibility').textContent = `${data.current.visibility} km`;
    }

    updateForecast(data) {
        // Update hourly forecast
        const hourlyContainer = document.querySelector('#hourlyForecast .forecast-scroll');
        hourlyContainer.innerHTML = '';
        
        data.hourly.forEach(hour => {
            const item = document.createElement('div');
            item.className = 'forecast-item';
            item.innerHTML = `
                <div class="time">${hour.time}:00</div>
                <div class="icon">${hour.icon}</div>
                <div class="temp">${hour.temp}°</div>
            `;
            hourlyContainer.appendChild(item);
        });

        // Update daily forecast
        const dailyContainer = document.querySelector('.daily-forecast-grid');
        dailyContainer.innerHTML = '';
        
        data.daily.forEach(day => {
            const item = document.createElement('div');
            item.className = 'daily-item';
            item.innerHTML = `
                <div class="day">${day.day}</div>
                <div class="icon">${day.icon}</div>
                <div class="description">${day.description}</div>
                <div class="temps">
                    <span class="high">${day.high}°</span>
                    <span class="low">${day.low}°</span>
                </div>
                <div class="humidity">${day.humidity}%</div>
            `;
            dailyContainer.appendChild(item);
        });
    }

    updateAirQuality(aqi) {
        document.getElementById('aqiValue').textContent = aqi;
        
        let status, color;
        if (aqi <= 50) {
            status = 'Good';
            color = '#10b981';
        } else if (aqi <= 100) {
            status = 'Moderate';
            color = '#f59e0b';
        } else if (aqi <= 150) {
            status = 'Unhealthy for Sensitive';
            color = '#f97316';
        } else {
            status = 'Unhealthy';
            color = '#ef4444';
        }
        
        document.getElementById('aqiStatus').textContent = status;
        document.getElementById('aqiProgress').style.width = `${Math.min(aqi, 200) / 2}%`;
        document.getElementById('aqiProgress').style.backgroundColor = color;
    }

    updateUVIndex(uvIndex) {
        document.getElementById('uvValue').textContent = uvIndex;
        
        let risk, rotation;
        if (uvIndex <= 2) {
            risk = 'Low';
            rotation = -60;
        } else if (uvIndex <= 5) {
            risk = 'Moderate';
            rotation = -30;
        } else if (uvIndex <= 7) {
            risk = 'High';
            rotation = 0;
        } else if (uvIndex <= 10) {
            risk = 'Very High';
            rotation = 30;
        } else {
            risk = 'Extreme';
            rotation = 60;
        }
        
        document.getElementById('uvRisk').textContent = risk;
        document.getElementById('uvNeedle').style.transform = `translateX(-50%) rotate(${rotation}deg)`;
    }

    updateAlerts(alerts) {
        const container = document.getElementById('weatherAlerts');
        
        if (alerts.length === 0) {
            container.innerHTML = `
                <div class="no-alerts">
                    <i class="fas fa-check-circle"></i>
                    <span>No active alerts</span>
                </div>
            `;
        } else {
            container.innerHTML = alerts.map(alert => `
                <div class="alert-item">
                    <h4>${alert.title}</h4>
                    <p>${alert.description}</p>
                </div>
            `).join('');
        }
    }

    createTemperatureChart(hourlyData) {
        const ctx = document.getElementById('temperatureChart').getContext('2d');
        
        if (this.temperatureChart) {
            this.temperatureChart.destroy();
        }
        
        const labels = hourlyData.slice(0, 12).map(hour => `${hour.time}:00`);
        const temperatures = hourlyData.slice(0, 12).map(hour => hour.temp);
        
        this.temperatureChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Temperature',
                    data: temperatures,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#3b82f6',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            callback: function(value) {
                                return value + '°';
                            }
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    }
                },
                elements: {
                    point: {
                        hoverRadius: 8
                    }
                }
            }
        });
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        
        // Update content
        document.querySelectorAll('.forecast-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tabName}Forecast`).classList.add('active');
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Update theme toggle icon
        const icon = document.querySelector('#themeToggle i');
        icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    openSettings() {
        document.getElementById('settingsModal').classList.add('active');
    }

    closeSettings() {
        document.getElementById('settingsModal').classList.remove('active');
    }

    updateSettings() {
        // Get current settings
        const tempUnit = document.querySelector('input[name="tempUnit"]:checked').value;
        const windUnit = document.getElementById('windUnit').value;
        const refreshInterval = parseInt(document.getElementById('refreshInterval').value);
        
        this.settings = { tempUnit, windUnit, refreshInterval };
        this.saveSettings();
        
        // Restart auto-refresh with new interval
        this.startAutoRefresh();
        
        // Refresh display with new units
        this.loadDemoData();
    }

    loadSettings() {
        const saved = localStorage.getItem('weatherSettings');
        if (saved) {
            this.settings = { ...this.settings, ...JSON.parse(saved) };
        }
        
        // Apply saved theme
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        const icon = document.querySelector('#themeToggle i');
        icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        
        // Apply settings to form
        document.querySelector(`input[name="tempUnit"][value="${this.settings.tempUnit}"]`).checked = true;
        document.getElementById('windUnit').value = this.settings.windUnit;
        document.getElementById('refreshInterval').value = this.settings.refreshInterval;
    }

    saveSettings() {
        localStorage.setItem('weatherSettings', JSON.stringify(this.settings));
    }

    startAutoRefresh() {
        if (this.refreshTimer) {
            clearInterval(this.refreshTimer);
        }
        
        if (this.settings.refreshInterval > 0) {
            this.refreshTimer = setInterval(() => {
                this.loadDemoData();
            }, this.settings.refreshInterval);
        }
    }

    updateTime() {
        const now = new Date();
        const timeString = now.toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        document.getElementById('currentTime').textContent = timeString;
    }

    getWindUnit() {
        switch (this.settings.windUnit) {
            case 'mph': return 'mph';
            case 'ms': return 'm/s';
            default: return 'km/h';
        }
    }

    showLoading() {
        document.querySelector('.main-content').classList.add('loading');
    }

    hideLoading() {
        document.querySelector('.main-content').classList.remove('loading');
    }
}

// Advanced features
class WeatherAnimations {
    static createParticleEffect(weatherType) {
        const container = document.querySelector('.weather-icon-container');
        
        // Remove existing particles
        container.querySelectorAll('.particle').forEach(p => p.remove());
        
        if (weatherType === 'rain') {
            this.createRainEffect(container);
        } else if (weatherType === 'snow') {
            this.createSnowEffect(container);
        }
    }
    
    static createRainEffect(container) {
        for (let i = 0; i < 20; i++) {
            const drop = document.createElement('div');
            drop.className = 'particle rain-drop';
            drop.style.cssText = `
                position: absolute;
                width: 2px;
                height: 10px;
                background: linear-gradient(to bottom, transparent, #74b9ff);
                left: ${Math.random() * 100}%;
                animation: rainFall ${0.5 + Math.random() * 0.5}s linear infinite;
                animation-delay: ${Math.random() * 2}s;
            `;
            container.appendChild(drop);
        }
        
        // Add rain animation CSS
        if (!document.getElementById('rain-animation')) {
            const style = document.createElement('style');
            style.id = 'rain-animation';
            style.textContent = `
                @keyframes rainFall {
                    0% { transform: translateY(-20px); opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { transform: translateY(100px); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    static createSnowEffect(container) {
        for (let i = 0; i < 15; i++) {
            const flake = document.createElement('div');
            flake.className = 'particle snow-flake';
            flake.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: white;
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                animation: snowFall ${2 + Math.random() * 2}s linear infinite;
                animation-delay: ${Math.random() * 3}s;
            `;
            container.appendChild(flake);
        }
        
        // Add snow animation CSS
        if (!document.getElementById('snow-animation')) {
            const style = document.createElement('style');
            style.id = 'snow-animation';
            style.textContent = `
                @keyframes snowFall {
                    0% { transform: translateY(-20px) rotate(0deg); opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { transform: translateY(100px) rotate(360deg); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// Voice commands (experimental)
class VoiceCommands {
    constructor(weatherMonitor) {
        this.weatherMonitor = weatherMonitor;
        this.recognition = null;
        this.isListening = false;
        
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            this.setupSpeechRecognition();
        }
    }
    
    setupSpeechRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();
        
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.recognition.lang = 'en-US';
        
        this.recognition.onresult = (event) => {
            const command = event.results[0][0].transcript.toLowerCase();
            this.processCommand(command);
        };
        
        this.recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
        };
        
        // Add voice command button
        this.addVoiceButton();
    }
    
    addVoiceButton() {
        const voiceBtn = document.createElement('button');
        voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
        voiceBtn.className = 'voice-btn';
        voiceBtn.title = 'Voice commands';
        voiceBtn.addEventListener('click', () => this.toggleListening());
        
        document.querySelector('.header-controls').appendChild(voiceBtn);
    }
    
    toggleListening() {
        if (this.isListening) {
            this.recognition.stop();
            this.isListening = false;
        } else {
            this.recognition.start();
            this.isListening = true;
        }
    }
    
    processCommand(command) {
        if (command.includes('weather in') || command.includes('search for')) {
            const location = command.replace(/weather in|search for/g, '').trim();
            document.getElementById('locationInput').value = location;
            this.weatherMonitor.searchLocation();
        } else if (command.includes('current location')) {
            this.weatherMonitor.getCurrentLocation();
        } else if (command.includes('dark mode') || command.includes('dark theme')) {
            this.weatherMonitor.toggleTheme();
        } else if (command.includes('settings')) {
            this.weatherMonitor.openSettings();
        }
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    const weatherMonitor = new WeatherMonitor();
    const voiceCommands = new VoiceCommands(weatherMonitor);
    
    // Add some demo particle effects
    setTimeout(() => {
        WeatherAnimations.createParticleEffect('rain');
    }, 2000);
});