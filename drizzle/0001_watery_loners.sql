CREATE TABLE `alert_history` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`city` varchar(100) NOT NULL,
	`aqiLevel` int NOT NULL,
	`message` text NOT NULL,
	`notificationType` varchar(50) NOT NULL,
	`read` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `alert_history_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `aqi_predictions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`city` varchar(100) NOT NULL,
	`latitude` decimal(10,8) NOT NULL,
	`longitude` decimal(11,8) NOT NULL,
	`predictionTime` timestamp NOT NULL,
	`predictedAQI` int NOT NULL,
	`confidence` float NOT NULL,
	`modelVersion` varchar(50) NOT NULL,
	`trainingDataPoints` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `aqi_predictions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `aqi_readings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`city` varchar(100) NOT NULL,
	`latitude` decimal(10,8) NOT NULL,
	`longitude` decimal(11,8) NOT NULL,
	`aqi` int NOT NULL,
	`pm25` float,
	`pm10` float,
	`no2` float,
	`o3` float,
	`so2` float,
	`co` float,
	`temperature` float,
	`humidity` float,
	`windSpeed` float,
	`windDirection` float,
	`pressure` float,
	`visibility` float,
	`riskLevel` varchar(50) NOT NULL,
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	`source` varchar(50) NOT NULL,
	CONSTRAINT `aqi_readings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `community_reports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`city` varchar(100) NOT NULL,
	`latitude` decimal(10,8) NOT NULL,
	`longitude` decimal(11,8) NOT NULL,
	`description` text NOT NULL,
	`pollutionType` varchar(50) NOT NULL,
	`severity` int NOT NULL,
	`imageUrl` text,
	`upvotes` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `community_reports_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `health_profiles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`age` int,
	`healthConditions` json,
	`sensitivityLevel` enum('normal','sensitive','high_risk') DEFAULT 'normal',
	`lastAssessmentDate` timestamp,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `health_profiles_id` PRIMARY KEY(`id`),
	CONSTRAINT `health_profiles_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `age` int;--> statement-breakpoint
ALTER TABLE `users` ADD `healthConditions` json;--> statement-breakpoint
ALTER TABLE `users` ADD `alertThreshold` int DEFAULT 150;--> statement-breakpoint
ALTER TABLE `users` ADD `preferredCities` json;