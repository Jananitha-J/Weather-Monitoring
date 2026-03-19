# WeatherSphere - Interactive Weather Monitoring System

![WeatherSphere Logo](https://img.shields.io/badge/WeatherSphere-Interactive%20Weather%20Monitor-blue?style=for-the-badge&logo=weather&logoColor=white)

A modern, responsive weather monitoring application that provides real-time weather information with an intuitive and visually appealing interface. Built with clean architecture and smooth animations for an enhanced user experience.

## 🌟 Overview

WeatherSphere is a comprehensive weather monitoring system that delivers accurate weather data through an elegant web interface. The application features real-time weather updates, interactive forecasts, air quality monitoring, UV index tracking, and weather alerts, all presented with beautiful animations and a responsive design that works seamlessly across all devices.

## 🚀 Features

### Core Weather Monitoring
- **Real-time Weather Data**: Current temperature, humidity, wind speed, pressure, and visibility
- **Interactive Weather Icons**: Dynamic weather icons with particle effects (rain, snow, etc.)
- **Location-based Weather**: Automatic geolocation detection or manual city search
- **Multi-unit Support**: Celsius/Fahrenheit temperature units and various wind speed units

### Advanced Features
- **24-Hour Forecast**: Hourly weather predictions with detailed metrics
- **7-Day Forecast**: Extended weather outlook with daily summaries
- **Temperature Chart**: Interactive Chart.js visualization of temperature trends
- **Weather Radar**: Animated radar display with weather pattern simulation
- **Air Quality Index (AQI)**: Real-time air quality monitoring with health recommendations
- **UV Index Monitoring**: UV radiation levels with risk assessment
- **Weather Alerts**: Critical weather warnings and notifications

### User Experience
- **Dark/Light Theme Toggle**: Seamless theme switching with smooth transitions
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Settings Panel**: Customizable preferences for units and auto-refresh intervals
- **Auto-refresh**: Configurable automatic data updates
- **Smooth Animations**: CSS animations and transitions throughout the interface

## 🛠️ Tech Stack

### Frontend
- **HTML5**: Semantic markup and accessibility
- **CSS3**: Modern styling with CSS Variables, Flexbox, and Grid
- **JavaScript (ES6+)**: Object-oriented programming with classes and async/await
- **Chart.js**: Interactive data visualization for temperature charts

### Libraries & Frameworks
- **Font Awesome**: Icon library for weather symbols and UI elements
- **Google Fonts (Inter)**: Modern typography for enhanced readability

### API Integration
- **OpenWeatherMap API**: Comprehensive weather data including current conditions, forecasts, air quality, and UV index
- **Geolocation API**: Browser-based location detection for automatic weather updates

## 📱 Responsive Design

WeatherSphere is built with a mobile-first approach, ensuring optimal viewing and interaction across all screen sizes:

- **Desktop (≥1024px)**: Full feature layout with side-by-side components
- **Tablet (768px-1023px)**: Adapted grid layout with optimized spacing
- **Mobile (≤767px)**: Stacked layout with touch-friendly controls and collapsible sections

## 🔧 API Integration

The application integrates with the OpenWeatherMap API to fetch comprehensive weather data:

```javascript
// Example API endpoints used:
- Current Weather: /data/2.5/weather
- Hourly Forecast: /data/2.5/forecast
- Air Quality: /data/2.5/air_pollution
- UV Index: /data/2.5/uvi
```

**Note**: The current implementation includes demo data for development. To enable live data, replace the `apiKey` in `script.js` with your OpenWeatherMap API key.

## 📸 Screenshots

### Desktop View
![Desktop Interface](screenshots/desktop-view.png)
*Main dashboard showing current weather, forecasts, and interactive features*

### Mobile View
![Mobile Interface](screenshots/mobile-view.png)
*Responsive mobile layout with touch-optimized controls*

### Dark Theme
![Dark Theme](screenshots/dark-theme.png)
*Dark mode interface with consistent styling*

### Weather Chart
![Temperature Chart](screenshots/temperature-chart.png)
*Interactive Chart.js visualization of temperature trends*

## 🎮 Demo

Experience WeatherSphere live: **[View Demo on GitHub Pages](https://yourusername.github.io/weather-monitor)**

### How to Use
1. **Search Location**: Enter a city name or use the location button for current position
2. **View Current Weather**: See real-time temperature, conditions, and metrics
3. **Explore Forecasts**: Switch between hourly, daily, and chart views
4. **Check Air Quality**: Monitor AQI levels and health recommendations
5. **UV Protection**: View UV index and sun protection advice
6. **Customize Settings**: Adjust units, theme, and refresh preferences

## 🚀 Getting Started

### Prerequisites
- Modern web browser with JavaScript enabled
- Internet connection for API data
- OpenWeatherMap API key (optional for live data)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/weather-monitor.git
   cd weather-monitor
   ```

2. **Open in browser**
   ```bash
   # Simply open index.html in your web browser
   # Or use a local server for better experience
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

3. **Configure API (Optional)**
   - Get an API key from [OpenWeatherMap](https://openweathermap.org/api)
   - Replace `'demo'` with your API key in `script.js` line 3

### File Structure
```
weather-monitor/
├── index.html          # Main HTML structure
├── style.css           # Styling and responsive design
├── script.js           # Application logic and API integration
└── README.md           # Project documentation
```

## 🎨 Customization

### Themes
The application supports light and dark themes through CSS custom properties. Modify the `:root` and `[data-theme="dark"]` selectors in `style.css` to customize colors.

### API Configuration
Update the `WeatherMonitor` class constructor in `script.js` to modify API endpoints or add additional weather services.

### Animations
Weather animations are handled by the `WeatherAnimations` class. Extend this class to add new weather effects or modify existing ones.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenWeatherMap** for providing comprehensive weather data
- **Chart.js** for beautiful data visualizations
- **Font Awesome** for the icon library
- **Google Fonts** for the Inter font family

---

**Built with ❤️ for weather enthusiasts worldwide**
