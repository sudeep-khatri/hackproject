-- Add new tables for enhanced features

-- User Exposure Tracking - Track daily air quality exposure
CREATE TABLE `user_exposure` (
  `id` int AUTO_INCREMENT PRIMARY KEY,
  `userId` int NOT NULL,
  `date` date NOT NULL,
  `totalMinutesExposed` int NOT NULL DEFAULT 0,
  `avgAQI` float NOT NULL DEFAULT 0,
  `healthScore` int NOT NULL DEFAULT 100,
  `citiesVisited` json,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `user_date_idx` (`userId`, `date`)
);

-- Historical AQI Data - Store long-term trends
CREATE TABLE `historical_aqi` (
  `id` int AUTO_INCREMENT PRIMARY KEY,
  `city` varchar(100) NOT NULL,
  `date` date NOT NULL,
  `avgAQI` float NOT NULL,
  `minAQI` int NOT NULL,
  `maxAQI` int NOT NULL,
  `avgTemperature` float,
  `avgHumidity` float,
  `avgWindSpeed` float,
  `dataPoints` int NOT NULL DEFAULT 0,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  UNIQUE KEY `city_date_idx` (`city`, `date`)
);

-- User Alerts Configuration
CREATE TABLE `user_alerts` (
  `id` int AUTO_INCREMENT PRIMARY KEY,
  `userId` int NOT NULL,
  `city` varchar(100) NOT NULL,
  `threshold` int NOT NULL DEFAULT 150,
  `enabled` tinyint NOT NULL DEFAULT 1,
  `notifyEmail` tinyint NOT NULL DEFAULT 0,
  `notifyPush` tinyint NOT NULL DEFAULT 1,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `user_city_idx` (`userId`, `city`)
);

-- Smart Recommendations Cache
CREATE TABLE `smart_recommendations` (
  `id` int AUTO_INCREMENT PRIMARY KEY,
  `city` varchar(100) NOT NULL,
  `date` date NOT NULL,
  `bestTimeForExercise` varchar(50),
  `worstTimeForExercise` varchar(50),
  `outdoorActivitySafe` tinyint NOT NULL DEFAULT 1,
  `maskRecommended` tinyint NOT NULL DEFAULT 0,
  `windowsOpenSafe` tinyint NOT NULL DEFAULT 1,
  `recommendations` json,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  UNIQUE KEY `city_date_idx` (`city`, `date`)
);

-- Saved Comparisons
CREATE TABLE `saved_comparisons` (
  `id` int AUTO_INCREMENT PRIMARY KEY,
  `userId` int NOT NULL,
  `name` varchar(200) NOT NULL,
  `cities` json NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP
);
