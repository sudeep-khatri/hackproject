# Air Quality + Health Risk Predictor - TODO

## Phase 1: Architecture & Database
- [x] Design system architecture diagram
- [x] Create database schema (users, aqi_readings, predictions, reports, health_profiles)
- [x] Define API endpoints structure
- [x] Research and document external APIs (OpenWeatherMap, IQAir, OpenAQ)

## Phase 2: Backend APIs
- [x] Set up Express routes for AQI data
- [x] Implement /api/aqi/current endpoint
- [x] Implement /api/aqi/predict endpoint
- [x] Implement /api/user/profile endpoint
- [x] Implement /api/alerts endpoint
- [x] Implement /api/reports endpoint (community pollution reports)
- [x] Integrate external AQI APIs (OpenWeatherMap or IQAir)
- [x] Create database models and queries

## Phase 3: ML Model
- [x] Build Python ML microservice for AQI prediction
- [x] Implement Linear Regression or Random Forest model
- [x] Create training pipeline with historical data
- [x] Implement prediction endpoint
- [x] Integrate ML service with backend

## Phase 4: Frontend Dashboard
- [x] Create main dashboard layout
- [x] Build real-time AQI display with color-coded risk levels
- [x] Implement Recharts graphs for AQI trends
- [x] Add location selector for Nepal cities
- [x] Create 24-hour prediction chart
- [x] Add responsive design
- [x] Create health advice component
- [x] Create community reports component
- [x] Create carbon footprint tips page

## Phase 5: Health & Alerts
- [x] Implement health risk classification system
- [x] Build personalized health advice engine
- [x] Create user profile form (age, health conditions)
- [x] Implement browser notification system for alerts
- [x] Build community pollution reporting form
- [x] Display pollution hotspots on map
- [x] Create carbon footprint tips page

## Phase 6: Testing & Documentation
- [ ] Write unit tests for backend APIs
- [ ] Write integration tests
- [ ] Create deployment instructions
- [ ] Document API endpoints
- [ ] Create user guide

## Phase 7: Interactive Report
- [ ] Design interactive web report
- [ ] Create project overview visualization
- [ ] Build interactive charts for features
- [ ] Add deployment guide section

## Phase 8: Delivery
- [ ] Final testing and bug fixes
- [ ] Create checkpoint
- [ ] Deliver to user
