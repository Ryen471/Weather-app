# Weatherly 🌤️

A responsive weather dashboard that displays current weather conditions, upcoming forecasts, and a 7-day outlook based on the user's location.

## Preview

![Weatherly desktop preview](screenshots/weatherly-desktop.png)

## Features

- Detects the user's location using the browser Geolocation API.
- Displays current temperature, weather condition, humidity, wind speed, and feels-like temperature.
- Shows the upcoming forecast in 3-hour intervals.
- Displays a 7-day forecast with daily high and low temperatures.
- Uses weather-condition icons.
- Responsive layout for desktop and mobile screens.
- Glassmorphism-inspired interface with translucent cards, blur, borders, and soft shadows.

## Built With

- **HTML5** for page structure.
- **CSS3** for styling, glassmorphism, Flexbox, Grid, horizontal scrolling, and responsive media queries.
- **JavaScript (ES6+)** for API requests, asynchronous functions, DOM updates, array methods, and date formatting.
- **Browser Geolocation API** to get latitude and longitude.
- **OpenWeatherMap API** for current weather and 5-day / 3-hour forecast data.
- **Open-Meteo API** for the 7-day daily forecast.
- **Font Awesome** for interface and weather icons.

## APIs Used

### OpenWeatherMap

Used for:
- Current weather: `/data/2.5/weather`
- 5-day forecast in 3-hour intervals: `/data/2.5/forecast`

### Open-Meteo

Used for the 7-day forecast:
- Daily weather code
- Daily maximum temperature
- Daily minimum temperature

Open-Meteo is called without an API key.

## Run Locally

1. Clone this repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Open the project folder in your code editor.

3. Configure the OpenWeatherMap API key on the **server side**. Do not place the key in `index.js`, HTML, or any variable exposed to the browser.

4. Start the project using the local development setup configured for its server-side API route, then open the local URL in your browser.

5. Allow location access when the browser asks for permission.

> The frontend should call your own `/api/...` endpoint for OpenWeatherMap data. The server-side endpoint reads `OPENWEATHER_API_KEY` from the environment and forwards the request to OpenWeatherMap.

## Deployment

This project can be deployed on Vercel.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Add an environment variable named `OPENWEATHER_API_KEY` in **Project Settings → Environment Variables**.
4. Store it as a **Secret** (not a public/client-side variable).
5. Make sure the frontend calls the project's server-side `/api/...` route, not OpenWeatherMap directly.
6. Redeploy after adding or changing environment variables.

## API Key Security

- Never commit API keys to GitHub.
- Never put a private API key in frontend JavaScript.
- Do not use a `VITE_` or other public prefix for a private key.
- Keep local secrets in an ignored environment file and production secrets in the hosting provider's environment-variable settings.
- If a key was previously committed or exposed, regenerate it in the provider dashboard.

## Project Structure

```text
weatherly/
├── api/                  # Server-side API routes (Vercel Functions)
├── screenshots/
│   └── weatherly-desktop.png
├── index.html
├── index.css
├── index.js
└── README.md
```

## Notes

- The browser must grant location permission for automatic local weather.
- OpenWeatherMap's free forecast endpoint provides 3-hour forecast intervals, not a true hourly forecast.
- The 7-day outlook comes from Open-Meteo.
- Forecast availability and API limits depend on the providers' current plans.

---

Made as a hands-on JavaScript project while learning frontend development and working with real-world APIs.
