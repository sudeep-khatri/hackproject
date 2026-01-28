#!/usr/bin/env python3
"""
Air Quality Index (AQI) Prediction Model Training Script

This script trains a machine learning model to predict AQI values for the next 24 hours
based on historical AQI data and weather features.

Model: Random Forest Regressor
Features: Historical AQI, Temperature, Humidity, Wind Speed, Pressure, Hour of Day, Day of Week
Target: AQI value

The trained model is saved as 'model.pkl' for use in predictions.
"""

import numpy as np
import pandas as pd
import pickle
from datetime import datetime, timedelta
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score
import json

# Set random seed for reproducibility
np.random.seed(42)


def generate_synthetic_training_data(n_samples=1000):
    """
    Generate synthetic historical AQI and weather data for training.
    
    In production, this would be replaced with real historical data from APIs
    like OpenWeatherMap, IQAir, or local monitoring stations.
    
    Args:
        n_samples: Number of training samples to generate
        
    Returns:
        DataFrame with features and target AQI values
    """
    print(f"Generating {n_samples} synthetic training samples...")
    
    # Generate timestamps
    end_date = datetime.now()
    start_date = end_date - timedelta(days=180)  # 6 months of data
    timestamps = pd.date_range(start=start_date, end=end_date, periods=n_samples)
    
    # Generate synthetic features with realistic patterns
    hours = np.array([ts.hour for ts in timestamps])
    days_of_week = np.array([ts.weekday() for ts in timestamps])
    months = np.array([ts.month for ts in timestamps])
    
    data = {
        'timestamp': timestamps,
        'hour': hours,
        'day_of_week': days_of_week,
        'month': months,
    }
    
    # Base AQI with seasonal variation
    base_aqi = 80 + 40 * np.sin(np.arange(n_samples) / 365 * 2 * np.pi)
    
    # Add daily variation (higher during morning and evening)
    daily_variation = 30 * np.sin((hours - 6) / 24 * 2 * np.pi)
    
    # Add random noise
    noise = np.random.normal(0, 15, n_samples)
    
    # Combine to create realistic AQI pattern
    data['aqi'] = np.maximum(10, base_aqi + daily_variation + noise)
    
    # Generate weather features
    data['temperature'] = 15 + 15 * np.sin(np.arange(n_samples) / 365 * 2 * np.pi) + np.random.normal(0, 5, n_samples)
    data['humidity'] = 50 + 30 * np.sin((np.arange(n_samples) + 90) / 365 * 2 * np.pi) + np.random.normal(0, 10, n_samples)
    data['wind_speed'] = 5 + 3 * np.random.exponential(1, n_samples)
    data['pressure'] = 1013 + np.random.normal(0, 5, n_samples)
    
    # Previous AQI values (lag features for better prediction)
    data['aqi_lag_1'] = np.roll(data['aqi'], 1)
    data['aqi_lag_6'] = np.roll(data['aqi'], 6)
    data['aqi_lag_24'] = np.roll(data['aqi'], 24)
    
    df = pd.DataFrame(data)
    
    # Remove rows with NaN values (from lag features)
    df = df.dropna()
    
    print(f"Generated {len(df)} valid training samples")
    return df


def prepare_features(df):
    """
    Prepare features for model training.
    
    Feature Engineering:
    - Hour of day: Captures daily AQI patterns
    - Day of week: Captures weekly patterns
    - Month: Captures seasonal patterns
    - Temperature: Affects pollutant dispersion
    - Humidity: Affects particle suspension
    - Wind speed: Affects pollutant dispersion
    - Pressure: Affects atmospheric stability
    - Lag features: Previous AQI values for temporal patterns
    
    Args:
        df: DataFrame with raw data
        
    Returns:
        X: Feature matrix
        y: Target values (AQI)
        feature_names: List of feature names
    """
    feature_cols = [
        'hour', 'day_of_week', 'month',
        'temperature', 'humidity', 'wind_speed', 'pressure',
        'aqi_lag_1', 'aqi_lag_6', 'aqi_lag_24'
    ]
    
    X = df[feature_cols].values
    y = df['aqi'].values
    
    return X, y, feature_cols


def train_model(X, y, feature_names):
    """
    Train Random Forest model for AQI prediction.
    
    Model Configuration:
    - Algorithm: Random Forest Regressor
    - n_estimators: 100 trees
    - max_depth: 20 (prevents overfitting)
    - min_samples_split: 5
    - min_samples_leaf: 2
    
    Random Forest is chosen because:
    1. Handles non-linear relationships well
    2. Robust to outliers
    3. Provides feature importance
    4. Good performance on time-series data
    
    Args:
        X: Feature matrix
        y: Target values
        feature_names: List of feature names
        
    Returns:
        model: Trained Random Forest model
        metrics: Dictionary with training metrics
    """
    print("\nTraining Random Forest model...")
    
    # Split data into training and testing sets
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    
    # Scale features for better model performance
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Train Random Forest model
    model = RandomForestRegressor(
        n_estimators=100,
        max_depth=20,
        min_samples_split=5,
        min_samples_leaf=2,
        random_state=42,
        n_jobs=-1,  # Use all available cores
        verbose=1
    )
    
    model.fit(X_train_scaled, y_train)
    
    # Evaluate model
    y_pred_train = model.predict(X_train_scaled)
    y_pred_test = model.predict(X_test_scaled)
    
    train_rmse = np.sqrt(mean_squared_error(y_train, y_pred_train))
    test_rmse = np.sqrt(mean_squared_error(y_test, y_pred_test))
    train_r2 = r2_score(y_train, y_pred_train)
    test_r2 = r2_score(y_test, y_pred_test)
    
    print(f"\nModel Performance:")
    print(f"Training RMSE: {train_rmse:.2f}")
    print(f"Testing RMSE: {test_rmse:.2f}")
    print(f"Training R²: {train_r2:.4f}")
    print(f"Testing R²: {test_r2:.4f}")
    
    # Feature importance
    print(f"\nFeature Importance:")
    for name, importance in sorted(
        zip(feature_names, model.feature_importances_),
        key=lambda x: x[1],
        reverse=True
    ):
        print(f"  {name}: {importance:.4f}")
    
    metrics = {
        'train_rmse': float(train_rmse),
        'test_rmse': float(test_rmse),
        'train_r2': float(train_r2),
        'test_r2': float(test_r2),
        'feature_importance': dict(zip(feature_names, model.feature_importances_.tolist())),
    }
    
    return model, scaler, metrics


def save_model(model, scaler, metrics, feature_names):
    """
    Save trained model, scaler, and metadata to disk.
    
    Args:
        model: Trained model
        scaler: Feature scaler
        metrics: Training metrics
        feature_names: List of feature names
    """
    print("\nSaving model...")
    
    # Save model
    with open('ml/model.pkl', 'wb') as f:
        pickle.dump(model, f)
    
    # Save scaler
    with open('ml/scaler.pkl', 'wb') as f:
        pickle.dump(scaler, f)
    
    # Save metadata
    metadata = {
        'version': '1.0',
        'created_at': datetime.now().isoformat(),
        'model_type': 'RandomForestRegressor',
        'n_estimators': 100,
        'features': feature_names,
        'metrics': metrics,
    }
    
    with open('ml/metadata.json', 'w') as f:
        json.dump(metadata, f, indent=2)
    
    print("Model saved to ml/model.pkl")
    print("Scaler saved to ml/scaler.pkl")
    print("Metadata saved to ml/metadata.json")


def main():
    """Main training pipeline."""
    print("=" * 60)
    print("Air Quality Index (AQI) Prediction Model Training")
    print("=" * 60)
    
    # Generate synthetic training data
    df = generate_synthetic_training_data(n_samples=1000)
    
    # Prepare features
    X, y, feature_names = prepare_features(df)
    
    # Train model
    model, scaler, metrics = train_model(X, y, feature_names)
    
    # Save model
    save_model(model, scaler, metrics, feature_names)
    
    print("\n" + "=" * 60)
    print("Training completed successfully!")
    print("=" * 60)


if __name__ == "__main__":
    main()
