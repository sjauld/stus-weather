# Stu's Weather �🇺

A retro 1980s-style weather application featuring Australian cities plus Chennai, powered by the OpenMeteo API.

## Features

- **Real-time Weather Data**: Powered by OpenMeteo API
- **Australian Cities**: Support for 15 major Australian cities plus Chennai
- **Comprehensive Weather Info**: Current temperature, min/max, precipitation, wind speed, sunrise/sunset
- **Responsive Design**: Works on desktop and mobile devices
- **Aussie Vibes**: Fun Australian-style weather descriptions
- **Fun Easter Eggs**: Try the Konami code! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA

## Tech Stack

- **Backend**: Node.js with Express.js
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **API**: OpenMeteo Weather API
- **Testing**: Jest with Supertest
- **Styling**: Custom CSS with Google Fonts (Orbitron & Exo 2)

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ai-weather
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run the test suite
- `npm run test:watch` - Run tests in watch mode

## API Endpoints

### GET /api/cities
Returns a list of available cities.

### GET /api/weather/:city
Returns weather data for the specified city.

**Response format:**
```json
{
  "city": "Miami",
  "coordinates": { "lat": 25.7617, "lon": -80.1918 },
  "current": {
    "temperature": 28,
    "weatherCode": 0,
    "windSpeed": 15,
    "windDirection": 120,
    "time": "2025-07-04T12:00"
  },
  "today": {
    "maxTemp": 32,
    "minTemp": 24,
    "weatherCode": 0,
    "description": "Clear sky",
    "icon": "☀️",
    "vibe": "Perfect for cruising in a convertible!",
    "precipitation": 0,
    "maxWindSpeed": 18,
    "sunrise": "2025-07-04T06:30:00",
    "sunset": "2025-07-04T19:30:00"
  },
  "timestamp": "2025-07-04T12:00:00.000Z"
}
```

## Supported Cities

**Australian Cities:**
- Sydney, Melbourne, Brisbane, Perth, Adelaide
- Gold Coast, Newcastle, Canberra, Sunshine Coast
- Wollongong, Hobart, Geelong, Townsville, Cairns, Darwin

**International:**
- Chennai, India

## Testing

The app includes comprehensive tests for:
- API endpoints
- Weather data validation
- Error handling
- Frontend functionality (mocked)

Run tests with:
```bash
npm test
```

## Design Features

### 1980s Miami Aesthetic
- **Neon Colors**: Pink (#ff0080), Cyan (#00ffff), Purple (#8000ff)
- **Typography**: Orbitron (headers) and Exo 2 (body text)
- **Animations**: Glitch effects, pulsing neon, animated grid background
- **Grid Pattern**: Moving cyberpunk-style grid overlay

### Weather Presentation
- **Temperature Display**: Large, neon-glowing current temperature
- **Weather Icons**: Emoji-based weather representations
- **Aussie Vibes**: Fun, Australian-style weather descriptions
- **Details Panel**: Organized weather metrics in neon-bordered cards

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## License

MIT License - see LICENSE file for details

## Acknowledgments

- Weather data provided by [OpenMeteo](https://open-meteo.com/)
- Fonts from Google Fonts
- Inspired by the aesthetic of 1980s cyberpunk and Australian culture

---

*G'day mate, stay cool and keep it neon! 🇦�⚡*
