// Stu's Weather App - Client-side version for GitHub Pages

class WeatherApp {
    constructor() {
        this.cities = {
            'Sydney': { lat: -33.8688, lon: 151.2093 },
            'Melbourne': { lat: -37.8136, lon: 144.9631 },
            'Brisbane': { lat: -27.4698, lon: 153.0251 },
            'Perth': { lat: -31.9505, lon: 115.8605 },
            'Adelaide': { lat: -34.9285, lon: 138.6007 },
            'Canberra': { lat: -35.2809, lon: 149.1300 },
            'Darwin': { lat: -12.4634, lon: 130.8456 },
            'Hobart': { lat: -42.8821, lon: 147.3272 },
            'Gold Coast': { lat: -28.0167, lon: 153.4000 },
            'Newcastle': { lat: -32.9283, lon: 151.7817 },
            'Wollongong': { lat: -34.4251, lon: 150.8931 },
            'Chennai': { lat: 13.0827, lon: 80.2707 },
            'London': { lat: 51.509865, lon: 0.000 },
        };

        this.weatherCodes = {
            0: { description: 'Clear sky', icon: '☀️', vibe: 'Perfect for a beach day!' },
            1: { description: 'Mainly clear', icon: '🌤️', vibe: 'Great vibes, mate!' },
            2: { description: 'Partly cloudy', icon: '⛅', vibe: 'Still looking good!' },
            3: { description: 'Overcast', icon: '☁️', vibe: 'A bit moody, but cool nonetheless' },
            45: { description: 'Fog', icon: '🌫️', vibe: 'Mysterious morning mist' },
            48: { description: 'Depositing rime fog', icon: '🌫️', vibe: 'Frosty and funky' },
            51: { description: 'Light drizzle', icon: '🌦️', vibe: 'Just a light sprinkle' },
            53: { description: 'Moderate drizzle', icon: '🌦️', vibe: 'Getting a bit wet' },
            55: { description: 'Dense drizzle', icon: '🌧️', vibe: 'Time for an umbrella' },
            61: { description: 'Slight rain', icon: '🌧️', vibe: 'A little rain never hurt anyone' },
            63: { description: 'Moderate rain', icon: '🌧️', vibe: 'Stay dry, stay cool' },
            65: { description: 'Heavy rain', icon: '⛈️', vibe: 'Heavy rain down under' },
            80: { description: 'Slight rain showers', icon: '🌦️', vibe: 'Quick showers' },
            81: { description: 'Moderate rain showers', icon: '🌧️', vibe: 'Dancing in the rain' },
            82: { description: 'Violent rain showers', icon: '⛈️', vibe: 'Wild weather tonight!' },
            95: { description: 'Thunderstorm', icon: '⛈️', vibe: 'Thunder and lightning!' }
        };

        this.init();
    }

    init() {
        this.citySelect = document.getElementById('citySelect');
        this.getWeatherBtn = document.getElementById('getWeatherBtn');
        this.weatherDisplay = document.getElementById('weatherDisplay');
        this.errorDisplay = document.getElementById('errorDisplay');
        this.loadingDisplay = document.getElementById('loadingDisplay');

        this.loadCities();
        this.bindEvents();
        this.updateTime();
        setInterval(() => this.updateTime(), 1000);
    }

    loadCities() {
        Object.keys(this.cities).forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            this.citySelect.appendChild(option);
        });
    }

    bindEvents() {
        this.citySelect.addEventListener('change', () => {
            this.getWeatherBtn.disabled = !this.citySelect.value;
        });

        this.getWeatherBtn.addEventListener('click', () => {
            if (this.citySelect.value) {
                this.getWeather(this.citySelect.value);
            }
        });

        // Allow Enter key to trigger weather fetch
        this.citySelect.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && this.citySelect.value) {
                this.getWeather(this.citySelect.value);
            }
        });
    }

    async getWeather(cityName) {
        this.showLoading();
        
        try {
            const city = this.cities[cityName];
            if (!city) {
                throw new Error('City not found');
            }

            // Call OpenMeteo API directly (CORS-enabled)
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&daily=weathercode,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,windspeed_10m_max&current_weather=true&timezone=auto`;
            
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            // Process the data
            const today = data.daily;
            const current = data.current_weather;
            
            const weatherCode = today.weathercode[0];
            const weatherInfo = this.weatherCodes[weatherCode] || { 
                description: 'Unknown', 
                icon: '❓', 
                vibe: 'Something mysterious is happening' 
            };

            const weatherData = {
                city: cityName,
                coordinates: city,
                current: {
                    temperature: Math.round(current.temperature),
                    weatherCode: current.weathercode,
                    windSpeed: current.windspeed,
                    windDirection: current.winddirection,
                    time: current.time
                },
                today: {
                    maxTemp: Math.round(today.temperature_2m_max[0]),
                    minTemp: Math.round(today.temperature_2m_min[0]),
                    weatherCode: weatherCode,
                    description: weatherInfo.description,
                    icon: weatherInfo.icon,
                    vibe: weatherInfo.vibe,
                    precipitation: today.precipitation_sum[0],
                    maxWindSpeed: Math.round(today.windspeed_10m_max[0]),
                    sunrise: today.sunrise[0],
                    sunset: today.sunset[0]
                },
                timestamp: new Date().toISOString()
            };

            this.displayWeather(weatherData);
        } catch (error) {
            console.error('Error fetching weather:', error);
            this.showError('Failed to fetch weather data. Please try again.');
        }
    }

    displayWeather(data) {
        this.hideAll();
        
        // Update city name and time
        document.getElementById('cityName').textContent = data.city;
        
        // Update temperature
        document.getElementById('currentTemp').textContent = data.current.temperature;
        document.getElementById('minTemp').textContent = data.today.minTemp;
        document.getElementById('maxTemp').textContent = data.today.maxTemp;
        
        // Update weather info
        document.getElementById('weatherIcon').textContent = data.today.icon;
        document.getElementById('weatherDescription').textContent = data.today.description;
        document.getElementById('weatherVibe').textContent = data.today.vibe;
        
        // Update details
        document.getElementById('precipitation').textContent = `${data.today.precipitation} mm`;
        document.getElementById('windSpeed').textContent = `${data.today.maxWindSpeed} km/h`;
        document.getElementById('sunrise').textContent = this.formatTime(data.today.sunrise);
        document.getElementById('sunset').textContent = this.formatTime(data.today.sunset);
        
        this.weatherDisplay.classList.remove('hidden');
        
        // Add entrance animation
        this.weatherDisplay.style.opacity = '0';
        this.weatherDisplay.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            this.weatherDisplay.style.transition = 'all 0.5s ease';
            this.weatherDisplay.style.opacity = '1';
            this.weatherDisplay.style.transform = 'translateY(0)';
        }, 100);
    }

    showLoading() {
        this.hideAll();
        this.loadingDisplay.classList.remove('hidden');
    }

    showError(message) {
        this.hideAll();
        document.getElementById('errorText').textContent = message;
        this.errorDisplay.classList.remove('hidden');
        
        // Auto-hide error after 5 seconds
        setTimeout(() => {
            this.errorDisplay.classList.add('hidden');
        }, 5000);
    }

    hideAll() {
        this.weatherDisplay.classList.add('hidden');
        this.errorDisplay.classList.add('hidden');
        this.loadingDisplay.classList.add('hidden');
    }

    formatTime(timeString) {
        try {
            const date = new Date(timeString);
            return date.toLocaleTimeString('en-AU', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });
        } catch (error) {
            return timeString;
        }
    }

    updateTime() {
        const now = new Date();
        const timeString = now.toLocaleString('en-AU', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
        
        const timeElement = document.getElementById('currentTime');
        if (timeElement) {
            timeElement.textContent = timeString;
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
    
    // Add some retro easter eggs
    const konamiCode = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];
    let konamiIndex = 0;
    
    document.addEventListener('keydown', (e) => {
        if (e.code === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                // Easter egg activated!
                document.body.style.animation = 'rainbow 2s linear infinite';
                setTimeout(() => {
                    document.body.style.animation = '';
                }, 10000);
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
});

// Add rainbow animation for easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);
