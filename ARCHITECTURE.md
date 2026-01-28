# Air Quality + Health Risk Predictor - Architecture Documentation

## System Overview

This is a full-stack web application designed to monitor air quality in Nepal, predict future AQI levels using machine learning, and provide personalized health advice based on real-time and forecasted air quality data.

### Key Components

**Frontend (React + TypeScript + Tailwind CSS)**
- Real-time AQI dashboard with color-coded risk levels
- Interactive charts using Chart.js for trend visualization
- Google Maps integration for pollution hotspot mapping
- Community pollution reporting interface
- Health advice and carbon footprint tips pages
- Browser notification system for alerts

**Backend (Node.js + Express + tRPC)**
- REST API endpoints for AQI data, predictions, user profiles, and reports
- Integration with external AQI APIs (OpenWeatherMap, IQAir)
- Real-time data fetching and caching
- User authentication and profile management
- Community report storage and retrieval

**Database (MySQL)**
- User profiles with health information
- Historical AQI readings and predictions
- Community pollution reports
- User alert preferences and notification history

**ML Service (Python + scikit-learn)**
- Linear Regression or Random Forest model for 24-hour AQI prediction
- Training pipeline using historical weather and AQI data
- Prediction endpoint returning confidence intervals

---

## Database Schema

### Users Table
Stores user profile information and health conditions.

```
users (extends default Manus auth table)
├── id (Primary Key)
├── openId (OAuth identifier)
├── name
├── email
├── age
├── healthConditions (JSON: asthma, heart_disease, respiratory, etc.)
├── alertThreshold (AQI level for notifications)
├── preferredCities (JSON array of city names)
├── createdAt
├── updatedAt
```

### AQI Readings Table
Stores real-time and historical AQI data.

```
aqi_readings
├── id (Primary Key)
├── city
├── latitude
├── longitude
├── aqi (Air Quality Index value)
├── pm25 (PM2.5 concentration)
├── pm10 (PM10 concentration)
├── no2 (Nitrogen Dioxide)
├── o3 (Ozone)
├── so2 (Sulfur Dioxide)
├── co (Carbon Monoxide)
├── temperature
├── humidity
├── windSpeed
├── windDirection
├── pressure
├── visibility
├── riskLevel (Good, Moderate, Unhealthy, etc.)
├── timestamp
├── source (API source: openweathermap, iqair, etc.)
```

### AQI Predictions Table
Stores 24-hour AQI predictions from ML model.

```
aqi_predictions
├── id (Primary Key)
├── city
├── latitude
├── longitude
├── predictionTime
├── predictedAQI
├── confidence (0-1)
├── modelVersion
├── trainingDataPoints
├── createdAt
```

### Community Reports Table
Stores user-submitted pollution reports.

```
community_reports
├── id (Primary Key)
├── userId (Foreign Key to users)
├── city
├── latitude
├── longitude
├── description
├── pollutionType (smoke, dust, industrial, vehicle, etc.)
├── severity (1-5)
├── imageUrl (optional)
├── upvotes
├── createdAt
├── updatedAt
```

### Health Profiles Table
Stores personalized health advice and risk assessments.

```
health_profiles
├── id (Primary Key)
├── userId (Foreign Key to users)
├── age
├── healthConditions (JSON)
├── sensitivityLevel (normal, sensitive, high_risk)
├── lastAssessmentDate
├── updatedAt
```

### Alert History Table
Tracks sent notifications and user engagement.

```
alert_history
├── id (Primary Key)
├── userId (Foreign Key to users)
├── city
├── aqiLevel
├── message
├── notificationType (browser, email, etc.)
├── read
├── createdAt
```

---

## API Endpoints

### AQI Data Endpoints

**GET /api/aqi/current**
- Fetch current AQI for specified city or default (Kathmandu)
- Query params: `city`, `latitude`, `longitude`
- Returns: Current AQI, pollutants, weather data, risk level

**GET /api/aqi/history**
- Fetch historical AQI data for trend analysis
- Query params: `city`, `days` (default 7)
- Returns: Array of AQI readings with timestamps

**GET /api/aqi/cities**
- List all supported Nepal cities
- Returns: Array of city names with coordinates

### Prediction Endpoints

**GET /api/aqi/predict**
- Get 24-hour AQI prediction for specified city
- Query params: `city`
- Returns: Array of hourly predictions with confidence intervals

### User Profile Endpoints

**GET /api/user/profile**
- Fetch authenticated user's profile (protected)
- Returns: User data, health conditions, preferences

**POST /api/user/profile**
- Update user profile (protected)
- Body: `{ age, healthConditions, alertThreshold, preferredCities }`
- Returns: Updated user profile

**GET /api/user/health-advice**
- Get personalized health advice (protected)
- Query params: `city` (optional, uses current location if not provided)
- Returns: Health recommendations based on AQI and user profile

### Alert Endpoints

**GET /api/alerts**
- Fetch user's alert history (protected)
- Query params: `limit`, `offset`
- Returns: Array of past alerts

**POST /api/alerts/subscribe**
- Subscribe to AQI alerts for specific city (protected)
- Body: `{ city, threshold }`
- Returns: Subscription confirmation

**POST /api/alerts/unsubscribe**
- Unsubscribe from alerts (protected)
- Body: `{ city }`
- Returns: Confirmation

### Community Reports Endpoints

**GET /api/reports**
- Fetch community pollution reports
- Query params: `city`, `latitude`, `longitude`, `radius` (km)
- Returns: Array of reports with locations

**POST /api/reports**
- Submit new pollution report (protected)
- Body: `{ city, latitude, longitude, description, pollutionType, severity, imageUrl }`
- Returns: Created report with ID

**POST /api/reports/:id/upvote**
- Upvote a report (protected)
- Returns: Updated report with new upvote count

**GET /api/reports/:id**
- Fetch single report details
- Returns: Report with full details

---

## Nepal Cities Supported

- Kathmandu (default)
- Pokhara
- Lalitpur
- Bhaktapur
- Biratnagar
- Janakpur
- Dharan
- Itahari
- Birgunj
- Nepalgunj

---

## AQI Risk Levels & Color Coding

| AQI Range | Level | Color | Health Impact |
|-----------|-------|-------|----------------|
| 0-50 | Good | Green | No health impact |
| 51-100 | Moderate | Yellow | Acceptable air quality |
| 101-150 | Unhealthy for Sensitive Groups | Orange | Sensitive groups may experience effects |
| 151-200 | Unhealthy | Red | General population may experience effects |
| 201-300 | Very Unhealthy | Purple | Health alert |
| 301+ | Hazardous | Maroon | Health warning of emergency conditions |

---

## Health Risk Classification

**Normal (AQI 0-100)**
- General population: No restrictions
- Recommendations: Normal outdoor activities safe

**Sensitive Groups (AQI 101-200)**
- Children, elderly, people with respiratory/heart conditions
- Recommendations: Limit prolonged outdoor activities, use N95 masks if necessary

**High Risk (AQI 201+)**
- All populations at risk
- Recommendations: Avoid outdoor activities, stay indoors, use air purifiers

---

## External APIs Integration

### OpenWeatherMap AQI API
- Endpoint: `https://api.openweathermap.org/data/2.5/air_pollution`
- Provides: PM2.5, PM10, NO2, O3, SO2, CO
- Requires: API key (free tier available)

### IQAir API (Fallback)
- Endpoint: `https://api.waqi.info/feed/`
- Provides: Real-time AQI and pollutant data
- Requires: API key (free tier available)

### OpenWeatherMap Weather API
- Endpoint: `https://api.openweathermap.org/data/2.5/weather`
- Provides: Temperature, humidity, wind speed, pressure
- Used for: ML model features

---

## ML Model Architecture

### Model Type
Linear Regression or Random Forest Regressor

### Input Features
- Historical AQI (previous 24 hours)
- Temperature
- Humidity
- Wind speed
- Wind direction
- Atmospheric pressure
- Time of day (hour)
- Day of week
- Season

### Output
- Predicted AQI for next 24 hours (hourly)
- Confidence interval (95%)

### Training Data
- Minimum 6 months of historical data
- Fallback: Synthetic data for demo purposes

### Model Performance
- Target RMSE: < 20 AQI points
- Confidence interval: 95%

---

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Tailwind CSS 4, Chart.js, Google Maps API |
| Backend | Node.js, Express 4, tRPC 11 |
| Database | MySQL (TiDB compatible) |
| ML | Python 3.11, scikit-learn, pandas, numpy |
| Authentication | Manus OAuth |
| Deployment | Manus (built-in hosting) |

---

## Data Flow

1. **Real-time AQI Fetch**: Frontend requests current AQI → Backend fetches from external API → Stores in database → Returns to frontend
2. **Prediction**: Backend triggers ML service with latest data → ML model predicts next 24 hours → Stores predictions → Frontend displays chart
3. **Health Advice**: User profile + current AQI → Health advice engine generates recommendations → Frontend displays
4. **Alerts**: AQI exceeds threshold → System sends browser notification → Stores in alert history
5. **Community Reports**: User submits report → Stored in database → Displayed on map for other users

---

## Security Considerations

- All user data protected by Manus OAuth
- API endpoints require authentication where applicable (protected procedures)
- External API keys stored in environment variables
- Rate limiting on external API calls
- Input validation on all user submissions
- CORS enabled for frontend domain only

---

## Performance Optimization

- Cache AQI data for 30 minutes (external API calls are expensive)
- Lazy load map and charts
- Compress images for community reports
- Database indexing on city, timestamp, and user_id
- Implement pagination for report listings

---

## Deployment Architecture

```
┌─────────────────┐
│   Frontend      │
│  (React/Vite)   │
└────────┬────────┘
         │
┌────────▼────────────────┐
│   Manus Hosting         │
│  (Built-in + Custom     │
│   Domain Support)       │
└────────┬────────────────┘
         │
┌────────▼────────────────┐
│   Backend (Express)     │
│   tRPC API Gateway      │
└────────┬────────────────┘
         │
    ┌────┴─────┬──────────┐
    │           │          │
┌───▼──┐  ┌────▼──┐  ┌───▼────┐
│MySQL │  │Python │  │External│
│  DB  │  │ ML    │  │  APIs  │
└──────┘  └───────┘  └────────┘
```

---

## Development Workflow

1. **Backend Development**: Update schema → Run migrations → Add procedures → Write tests
2. **Frontend Development**: Design UI → Integrate tRPC calls → Add interactivity
3. **ML Development**: Prepare data → Train model → Evaluate → Deploy as microservice
4. **Integration**: Connect all components → End-to-end testing
5. **Deployment**: Create checkpoint → Publish via Manus UI

---

## File Structure

```
air-quality-predictor-nepal/
├── client/
│   ├── public/
│   │   ├── assets/
│   │   └── icons/
│   └── src/
│       ├── components/
│       │   ├── Dashboard.tsx
│       │   ├── AQIDisplay.tsx
│       │   ├── Chart.tsx
│       │   ├── Map.tsx
│       │   ├── HealthAdvice.tsx
│       │   ├── ReportForm.tsx
│       │   └── ui/
│       ├── pages/
│       │   ├── Home.tsx
│       │   ├── Dashboard.tsx
│       │   ├── HealthTips.tsx
│       │   ├── CarbonFootprint.tsx
│       │   └── NotFound.tsx
│       ├── contexts/
│       ├── hooks/
│       ├── lib/
│       │   └── trpc.ts
│       ├── App.tsx
│       ├── main.tsx
│       └── index.css
├── server/
│   ├── routers/
│   │   ├── aqi.ts
│   │   ├── user.ts
│   │   ├── alerts.ts
│   │   ├── reports.ts
│   │   └── index.ts
│   ├── db.ts
│   ├── storage.ts
│   └── _core/
├── drizzle/
│   ├── schema.ts
│   └── migrations/
├── ml/
│   ├── train.py
│   ├── predict.py
│   ├── model.pkl
│   └── requirements.txt
├── shared/
│   └── const.ts
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── ARCHITECTURE.md
├── README.md
└── todo.md
```

This architecture provides a scalable, maintainable foundation for the Air Quality + Health Risk Predictor application.
