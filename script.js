// DOM Elements
        const searchInput = document.getElementById('search-input');
        const searchBtn = document.getElementById('search-btn');
        const loadingElement = document.getElementById('loading');
        const errorElement = document.getElementById('error');
        const weatherDataElement = document.getElementById('weather-data');
        const locationElement = document.getElementById('location');
        const dateElement = document.getElementById('date');
        const temperatureElement = document.getElementById('temperature');
        const weatherIconElement = document.getElementById('weather-icon');
        const weatherDescriptionElement = document.getElementById('weather-description');
        const humidityElement = document.getElementById('humidity');
        const windSpeedElement = document.getElementById('wind-speed');
        const pressureElement = document.getElementById('pressure');
        const sunriseElement = document.getElementById('sunrise');
        const sunsetElement = document.getElementById('sunset');
        const feelsLikeElement = document.getElementById('feels-like');
        const forecastContainer = document.getElementById('forecast-container');
        const unitButtons = document.querySelectorAll('.unit-btn');

        // App State
        let currentUnit = 'metric';
        let currentWeatherData = null;

        // API Configuration
        const API_KEY = 'demo_key'; // In a real app, you would use a valid API key
        // For demo purposes, we'll use mock data since we don't have a real API key

        // Initialize the app
        function initApp() {
            // Set current date
            updateDate();
            
            // Event listeners
            searchBtn.addEventListener('click', handleSearch);
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    handleSearch();
                }
            });
            
            unitButtons.forEach(button => {
                button.addEventListener('click', () => {
                    const unit = button.getAttribute('data-unit');
                    toggleUnit(unit);
                });
            });
            
            // Load default city weather
            fetchWeatherData('New York');
        }

        // Handle search
        function handleSearch() {
            const city = searchInput.value.trim();
            if (city) {
                fetchWeatherData(city);
            }
        }

        // Fetch weather data
        function fetchWeatherData(city) {
            showLoading();
            hideError();
            hideWeatherData();
            
            // In a real application, you would make an API call here
            // For demo purposes, we'll use mock data
            setTimeout(() => {
                // Simulate API call delay
                const mockData = getMockWeatherData(city);
                
                if (mockData) {
                    currentWeatherData = mockData;
                    displayWeatherData(mockData);
                    showWeatherData();
                } else {
                    showError();
                }
                
                hideLoading();
            }, 1000);
        }

        // Display weather data
        function displayWeatherData(data) {
            const { location, current, forecast } = data;
            
            // Update location
            locationElement.textContent = `${location.name}, ${location.country}`;
            
            // Update current weather
            temperatureElement.textContent = formatTemperature(current.temp, currentUnit);
            weatherDescriptionElement.textContent = current.weather[0].description;
            humidityElement.textContent = `${current.humidity}%`;
            windSpeedElement.textContent = formatWindSpeed(current.wind_speed, currentUnit);
            pressureElement.textContent = `${current.pressure} hPa`;
            sunriseElement.textContent = formatTime(current.sunrise);
            sunsetElement.textContent = formatTime(current.sunset);
            feelsLikeElement.textContent = formatTemperature(current.feels_like, currentUnit);
            
            // Update weather icon
            updateWeatherIcon(current.weather[0].icon, current.weather[0].main);
            
            // Update forecast
            updateForecast(forecast);
        }

        // Update forecast
        function updateForecast(forecast) {
            forecastContainer.innerHTML = '';
            
            forecast.forEach(day => {
                const forecastCard = document.createElement('div');
                forecastCard.className = 'forecast-card';
                
                forecastCard.innerHTML = `
                    <div class="forecast-day">${formatDay(day.dt)}</div>
                    <div class="forecast-icon">
                        <i class="wi ${getWeatherIconClass(day.weather[0].icon, day.weather[0].main)}"></i>
                    </div>
                    <div class="forecast-temp">${formatTemperature(day.temp.max, currentUnit)} / ${formatTemperature(day.temp.min, currentUnit)}</div>
                    <div class="forecast-description">${day.weather[0].description}</div>
                `;
                
                forecastContainer.appendChild(forecastCard);
            });
        }

        // Toggle temperature unit
        function toggleUnit(unit) {
            if (unit === currentUnit) return;
            
            currentUnit = unit;
            
            // Update active button
            unitButtons.forEach(button => {
                if (button.getAttribute('data-unit') === unit) {
                    button.classList.add('active');
                } else {
                    button.classList.remove('active');
                }
            });
            
            // Update displayed temperatures
            if (currentWeatherData) {
                displayWeatherData(currentWeatherData);
            }
        }

        // Format temperature based on unit
        function formatTemperature(temp, unit) {
            if (unit === 'imperial') {
                // Convert Celsius to Fahrenheit
                return `${Math.round((temp * 9/5) + 32)}°F`;
            }
            return `${Math.round(temp)}°C`;
        }

        // Format wind speed based on unit
        function formatWindSpeed(speed, unit) {
            if (unit === 'imperial') {
                // Convert m/s to mph
                return `${Math.round(speed * 2.237)} mph`;
            }
            return `${Math.round(speed * 3.6)} km/h`;
        }

        // Format timestamp to time
        function formatTime(timestamp) {
            const date = new Date(timestamp * 1000);
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }

        // Format timestamp to day name
        function formatDay(timestamp) {
            const date = new Date(timestamp * 1000);
            return date.toLocaleDateString([], { weekday: 'short' });
        }

        // Update weather icon
        function updateWeatherIcon(iconCode, main) {
            const iconClass = getWeatherIconClass(iconCode, main);
            weatherIconElement.className = `wi ${iconClass}`;
        }

        // Get weather icon class based on condition
        function getWeatherIconClass(iconCode, main) {
            const iconMap = {
                '01d': 'wi-day-sunny',
                '01n': 'wi-night-clear',
                '02d': 'wi-day-cloudy',
                '02n': 'wi-night-cloudy',
                '03d': 'wi-cloud',
                '03n': 'wi-cloud',
                '04d': 'wi-cloudy',
                '04n': 'wi-cloudy',
                '09d': 'wi-rain',
                '09n': 'wi-rain',
                '10d': 'wi-day-rain',
                '10n': 'wi-night-rain',
                '11d': 'wi-thunderstorm',
                '11n': 'wi-thunderstorm',
                '13d': 'wi-snow',
                '13n': 'wi-snow',
                '50d': 'wi-fog',
                '50n': 'wi-fog'
            };
            
            // Fallback based on main weather condition
            const fallbackMap = {
                'Clear': 'wi-day-sunny',
                'Clouds': 'wi-cloudy',
                'Rain': 'wi-rain',
                'Drizzle': 'wi-rain',
                'Thunderstorm': 'wi-thunderstorm',
                'Snow': 'wi-snow',
                'Mist': 'wi-fog',
                'Smoke': 'wi-smoke',
                'Haze': 'wi-day-haze',
                'Dust': 'wi-dust',
                'Fog': 'wi-fog',
                'Sand': 'wi-sandstorm',
                'Ash': 'wi-volcano',
                'Squall': 'wi-strong-wind',
                'Tornado': 'wi-tornado'
            };
            
            return iconMap[iconCode] || fallbackMap[main] || 'wi-day-sunny';
        }

        // Update current date
        function updateDate() {
            const now = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            dateElement.textContent = now.toLocaleDateString(undefined, options);
        }

        // Show/hide elements
        function showLoading() {
            loadingElement.classList.remove('hidden');
        }

        function hideLoading() {
            loadingElement.classList.add('hidden');
        }

        function showError() {
            errorElement.classList.remove('hidden');
        }

        function hideError() {
            errorElement.classList.add('hidden');
        }

        function showWeatherData() {
            weatherDataElement.classList.remove('hidden');
        }

        function hideWeatherData() {
            weatherDataElement.classList.add('hidden');
        }

        // Mock weather data for demonstration
        function getMockWeatherData(city) {
            const mockData = {
                "London": {
                    location: {
                        name: "London",
                        country: "GB"
                    },
                    current: {
                        dt: Math.floor(Date.now() / 1000),
                        temp: 15,
                        feels_like: 14,
                        pressure: 1015,
                        humidity: 72,
                        wind_speed: 4.5,
                        sunrise: Math.floor(Date.now() / 1000) - 36000,
                        sunset: Math.floor(Date.now() / 1000) + 36000,
                        weather: [
                            {
                                main: "Clouds",
                                description: "scattered clouds",
                                icon: "03d"
                            }
                        ]
                    },
                    forecast: [
                        {
                            dt: Math.floor(Date.now() / 1000) + 86400,
                            temp: {
                                min: 12,
                                max: 17
                            },
                            weather: [
                                {
                                    main: "Clouds",
                                    description: "broken clouds",
                                    icon: "04d"
                                }
                            ]
                        },
                        {
                            dt: Math.floor(Date.now() / 1000) + 172800,
                            temp: {
                                min: 11,
                                max: 16
                            },
                            weather: [
                                {
                                    main: "Rain",
                                    description: "light rain",
                                    icon: "10d"
                                }
                            ]
                        },
                        {
                            dt: Math.floor(Date.now() / 1000) + 259200,
                            temp: {
                                min: 10,
                                max: 15
                            },
                            weather: [
                                {
                                    main: "Rain",
                                    description: "moderate rain",
                                    icon: "10d"
                                }
                            ]
                        },
                        {
                            dt: Math.floor(Date.now() / 1000) + 345600,
                            temp: {
                                min: 9,
                                max: 14
                            },
                            weather: [
                                {
                                    main: "Clouds",
                                    description: "overcast clouds",
                                    icon: "04d"
                                }
                            ]
                        },
                        {
                            dt: Math.floor(Date.now() / 1000) + 432000,
                            temp: {
                                min: 10,
                                max: 16
                            },
                            weather: [
                                {
                                    main: "Clear",
                                    description: "clear sky",
                                    icon: "01d"
                                }
                            ]
                        }
                    ]
                },
                "New York": {
                    location: {
                        name: "New York",
                        country: "US"
                    },
                    current: {
                        dt: Math.floor(Date.now() / 1000),
                        temp: 24,
                        feels_like: 26,
                        pressure: 1012,
                        humidity: 65,
                        wind_speed: 4.2,
                        sunrise: Math.floor(Date.now() / 1000) - 36000,
                        sunset: Math.floor(Date.now() / 1000) + 36000,
                        weather: [
                            {
                                main: "Clear",
                                description: "clear sky",
                                icon: "01d"
                            }
                        ]
                    },
                    forecast: [
                        {
                            dt: Math.floor(Date.now() / 1000) + 86400,
                            temp: {
                                min: 20,
                                max: 26
                            },
                            weather: [
                                {
                                    main: "Clear",
                                    description: "clear sky",
                                    icon: "01d"
                                }
                            ]
                        },
                        {
                            dt: Math.floor(Date.now() / 1000) + 172800,
                            temp: {
                                min: 19,
                                max: 25
                            },
                            weather: [
                                {
                                    main: "Clouds",
                                    description: "few clouds",
                                    icon: "02d"
                                }
                            ]
                        },
                        {
                            dt: Math.floor(Date.now() / 1000) + 259200,
                            temp: {
                                min: 18,
                                max: 24
                            },
                            weather: [
                                {
                                    main: "Rain",
                                    description: "light rain",
                                    icon: "10d"
                                }
                            ]
                        },
                        {
                            dt: Math.floor(Date.now() / 1000) + 345600,
                            temp: {
                                min: 17,
                                max: 23
                            },
                            weather: [
                                {
                                    main: "Clouds",
                                    description: "scattered clouds",
                                    icon: "03d"
                                }
                            ]
                        },
                        {
                            dt: Math.floor(Date.now() / 1000) + 432000,
                            temp: {
                                min: 19,
                                max: 25
                            },
                            weather: [
                                {
                                    main: "Clear",
                                    description: "clear sky",
                                    icon: "01d"
                                }
                            ]
                        }
                    ]
                },
                "Tokyo": {
                    location: {
                        name: "Tokyo",
                        country: "JP"
                    },
                    current: {
                        dt: Math.floor(Date.now() / 1000),
                        temp: 28,
                        feels_like: 30,
                        pressure: 1010,
                        humidity: 75,
                        wind_speed: 3.1,
                        sunrise: Math.floor(Date.now() / 1000) - 36000,
                        sunset: Math.floor(Date.now() / 1000) + 36000,
                        weather: [
                            {
                                main: "Rain",
                                description: "moderate rain",
                                icon: "10d"
                            }
                        ]
                    },
                    forecast: [
                        {
                            dt: Math.floor(Date.now() / 1000) + 86400,
                            temp: {
                                min: 25,
                                max: 29
                            },
                            weather: [
                                {
                                    main: "Rain",
                                    description: "light rain",
                                    icon: "10d"
                                }
                            ]
                        },
                        {
                            dt: Math.floor(Date.now() / 1000) + 172800,
                            temp: {
                                min: 24,
                                max: 28
                            },
                            weather: [
                                {
                                    main: "Clouds",
                                    description: "broken clouds",
                                    icon: "04d"
                                }
                            ]
                        },
                        {
                            dt: Math.floor(Date.now() / 1000) + 259200,
                            temp: {
                                min: 25,
                                max: 30
                            },
                            weather: [
                                {
                                    main: "Clear",
                                    description: "clear sky",
                                    icon: "01d"
                                }
                            ]
                        },
                        {
                            dt: Math.floor(Date.now() / 1000) + 345600,
                            temp: {
                                min: 26,
                                max: 31
                            },
                            weather: [
                                {
                                    main: "Clear",
                                    description: "clear sky",
                                    icon: "01d"
                                }
                            ]
                        },
                        {
                            dt: Math.floor(Date.now() / 1000) + 432000,
                            temp: {
                                min: 26,
                                max: 31
                            },
                            weather: [
                                {
                                    main: "Clouds",
                                    description: "scattered clouds",
                                    icon: "03d"
                                }
                            ]
                        }
                    ]
                }
            };
            
            return mockData[city] || mockData['New York'];
        }

        // Initialize the app when page loads
        window.addEventListener('DOMContentLoaded', initApp);