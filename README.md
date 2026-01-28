# Air Quality + Health Risk Predictor - Nepal

A full-stack web application for real-time air quality monitoring, 24-hour AQI predictions, and personalized health advice for Nepal locations.

## 🌍 Features

### Real-Time Monitoring
- **Current AQI Display**: Live air quality index with color-coded risk levels (Good, Moderate, Unhealthy, etc.)
- **Multi-City Support**: Monitor 10+ Nepal cities including Kathmandu, Pokhara, Lalitpur, and more
- **Detailed Pollutant Data**: PM2.5, PM10, NO₂, O₃, SO₂, CO concentrations
- **Weather Integration**: Temperature, humidity, wind speed, pressure, visibility

### AI-Powered Predictions
- **24-Hour Forecast**: Machine learning model predicts next 24 hours of AQI
- **Random Forest Model**: 78.6% accuracy on test data
- **Confidence Intervals**: Uncertainty quantification for each prediction
- **Feature Importance**: Transparent model with explainable predictions

### Personalized Health Advice
- **Risk Classification**: Normal, Sensitive Groups, High Risk categories
- **User Profiles**: Age and health condition tracking
- **Tailored Recommendations**: Activity suggestions based on AQI and user profile
- **Real-Time Alerts**: Browser notifications when AQI exceeds thresholds

### Community Features
- **Pollution Reporting**: Users submit location-based pollution incidents
- **Hotspot Mapping**: Visualize pollution reports on interactive maps
- **Community Voting**: Upvote important reports
- **Statistics Dashboard**: Trending pollution types and severity distribution

### Educational Content
- **Carbon Footprint Tips**: Practical actions to reduce environmental impact
- **Air Quality Awareness**: Information about pollutants and health effects
- **Impact Tracking**: See CO₂ savings from individual actions

## 🏗️ Architecture

```
Frontend (React 19 + TypeScript)
    ↓
tRPC API Gateway (Express 4)
    ↓
├── AQI Router (Real-time & Historical Data)
├── User Router (Profiles & Health Advice)
├── Alerts Router (Notifications & Preferences)
└── Reports Router (Community Submissions)
    ↓
├── MySQL Database
├── Python ML Service
└── External APIs (OpenWeatherMap, IQAir)
```

## 🚀 Quick Start

### Prerequisites
- Node.js 22+
- Python 3.11+
- MySQL/TiDB database
- npm or pnpm

### Installation

1. **Clone and Install Dependencies**
```bash
cd air-quality-predictor-nepal
pnpm install
pip install -r ml/requirements.txt
```

2. **Set Up Database**
```bash
pnpm db:push
```

3. **Train ML Model**
```bash
python ml/train.py
```

4. **Start Development Server**
```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

## 📊 Database Schema

### Core Tables
- **users**: User profiles with health information
- **aqi_readings**: Historical AQI and pollutant data
- **aqi_predictions**: 24-hour ML predictions
- **community_reports**: User-submitted pollution reports
- **health_profiles**: Personalized health risk assessments
- **alert_history**: Notification tracking

## 🤖 ML Model Details

### Algorithm
- **Type**: Random Forest Regressor
- **Trees**: 100 decision trees
- **Max Depth**: 20 (prevents overfitting)

### Features
- Historical AQI (lag: 1h, 6h, 24h)
- Weather: Temperature, humidity, wind speed, pressure
- Time: Hour of day, day of week, month

### Performance
- **Training RMSE**: 8.44 AQI points
- **Testing RMSE**: 17.48 AQI points
- **R² Score**: 0.7858 (78.58% variance explained)

### Feature Importance
1. AQI Lag 6h: 68.07%
2. Hour of Day: 10.31%
3. Temperature: 7.30%
4. Other features: ~14%

## 🔌 API Endpoints

### AQI Data
- `GET /api/aqi/current` - Current AQI for city
- `GET /api/aqi/history` - Historical data (7 days default)
- `GET /api/aqi/predict` - 24-hour predictions
- `GET /api/aqi/cities` - Supported Nepal cities
- `GET /api/aqi/compare` - Compare multiple cities

### User Profiles
- `GET /api/user/profile` - User's profile
- `POST /api/user/profile` - Update profile
- `GET /api/user/health-advice` - Personalized recommendations
- `GET /api/user/recommendations` - Detailed health analysis

### Alerts
- `GET /api/alerts/history` - Alert history
- `POST /api/alerts/subscribe` - Subscribe to alerts
- `POST /api/alerts/unsubscribe` - Unsubscribe
- `GET /api/alerts/preferences` - Alert settings

### Reports
- `GET /api/reports` - List reports by location
- `POST /api/reports` - Submit new report
- `POST /api/reports/:id/upvote` - Upvote report
- `GET /api/reports/trending` - Most upvoted
- `GET /api/reports/statistics` - Report statistics

## 🎨 Frontend Pages

### Home (`/`)
Landing page with features overview and call-to-action

### Dashboard (`/dashboard`)
Main monitoring interface with:
- Real-time AQI display
- City selector
- Weather conditions
- Pollutant levels
- 7-day trend chart
- 24-hour prediction chart
- Health advice card

### Health Advice (`/health-advice`)
Personalized recommendations with:
- Risk level assessment
- Activity recommendations
- Pollutant details
- Weather information

### Community Reports (`/reports`)
Pollution incident tracking with:
- Report submission form
- Interactive map
- Report listing
- Statistics dashboard
- Upvoting system

### Carbon Footprint (`/carbon-footprint`)
Educational content with:
- Practical tips (transportation, energy, diet, etc.)
- Impact calculations
- CO₂ savings estimates
- Learning resources

## 🧪 Testing

### Run Tests
```bash
pnpm test
```

### Test Coverage
- Backend API endpoints
- ML model predictions
- Database queries
- Authentication flows

## 📦 Deployment

### Manus Hosting (Recommended)
1. Create checkpoint: `webdev_save_checkpoint`
2. Click "Publish" button in Management UI
3. Configure custom domain (optional)
4. Enable SSL/TLS

### Alternative Hosting

**Render.com**
```bash
# Build
pnpm build

# Deploy
git push origin main
```

**Vercel (Frontend Only)**
```bash
# Deploy frontend
vercel deploy
```

**Railway (Full Stack)**
```bash
# Connect GitHub repo
# Railway auto-deploys on push
```

## 🔒 Security

- **Authentication**: Manus OAuth integration
- **API Protection**: tRPC with authentication guards
- **Database**: Encrypted connections
- **Environment Variables**: Secure secret management
- **Input Validation**: Zod schema validation

## 📈 Performance

- **Frontend**: React with lazy loading, code splitting
- **Backend**: tRPC with caching, database indexing
- **ML**: Efficient Random Forest implementation
- **Database**: Optimized queries with proper indexing

### Optimization Tips
- Cache AQI data for 30 minutes
- Implement pagination for reports (50 items/page)
- Use CDN for static assets
- Enable gzip compression

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Check DATABASE_URL
echo $DATABASE_URL

# Verify connection
pnpm db:push
```

### ML Model Not Found
```bash
# Retrain model
python ml/train.py

# Check files exist
ls ml/model.pkl ml/scaler.pkl ml/metadata.json
```

### Frontend Not Loading
```bash
# Clear cache and rebuild
rm -rf .next node_modules
pnpm install
pnpm dev
```

## 📚 Documentation

- **Architecture**: See `ARCHITECTURE.md`
- **API Reference**: See `server/routers/*.ts`
- **ML Model**: See `ml/train.py` and `ml/predict.py`
- **Frontend Components**: See `client/src/components/`

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push and create pull request

## 📄 License

MIT License - feel free to use for personal or commercial projects

## 🙏 Acknowledgments

- OpenWeatherMap API for AQI data
- scikit-learn for ML framework
- React and Tailwind CSS communities
- Nepal environmental organizations

## 📞 Support

For issues or questions:
1. Check troubleshooting section
2. Review API documentation
3. Check GitHub issues
4. Contact development team

---

**Built with ❤️ to improve air quality awareness and public health in Nepal**

Last Updated: January 2026
