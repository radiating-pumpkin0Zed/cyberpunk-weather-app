# Cyber Weather Scanner

A weather app with a cyberpunk style! Check the weather for any city with a neon glow look.

## Features

- Shows temperature, humidity, wind speed, and weather description
- Neon design with glowing effects
- Works on mobile and desktop
- **Secure API key handling** - API key stored server-side, never exposed to the client

## Prerequisites

- [Docker](https://www.docker.com/get-started) and Docker Compose installed
- An API key from [OpenWeatherMap](https://openweathermap.org/api) (free tier available)

## Setup & Installation

### Option 1: Using Docker (Recommended)

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd cyberpunk-weather-app
   ```

2. **Set up your API key:**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   
   # Edit .env and add your OpenWeatherMap API key
   # OPENWEATHER_API_KEY=your_actual_api_key_here
   ```

3. **Run with Docker Compose:**
   ```bash
   docker compose up
   ```

4. **Open your browser:**
   Navigate to http://localhost:3000

### Option 2: Local Development

1. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

2. **Set up your API key:**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   
   # Edit .env and add your OpenWeatherMap API key
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to http://localhost:3000

## Project Structure

```
cyberpunk-weather-app/
├── public/              # Frontend static files
│   ├── index.html      # Main HTML page
│   ├── styles.css      # Cyberpunk styling
│   └── script.js       # Frontend JavaScript
├── server.js           # Express backend server
├── package.json        # Node.js dependencies
├── Dockerfile          # Docker container configuration
├── docker-compose.yml  # Docker Compose configuration
├── .env.example        # Example environment variables
└── .env               # Your actual environment variables (not in git)
```

## How It Works

1. The frontend (in `/public`) provides the user interface
2. When you search for a city, the frontend calls the backend API
3. The backend server (`server.js`) makes the actual request to OpenWeatherMap using the secure API key
4. Weather data is returned to the frontend and displayed with cyberpunk styling

## Security

- API key is stored in environment variables on the server
- Never exposed to client-side code
- All weather requests are proxied through the backend

## Troubleshooting

- **Port already in use:** Change the port in `.env` and `docker-compose.yml`
- **API key not working:** Ensure your OpenWeatherMap API key is valid and activated
- **Docker issues:** Make sure Docker Desktop is running

## Future Ideas

- Add a button to switch between Celsius and Fahrenheit
- Change background based on weather conditions
- Add more weather details and forecasts
- Add weather animations

## Contributing

Feel free to share or improve it! Pull requests are welcome.

## License

ISC