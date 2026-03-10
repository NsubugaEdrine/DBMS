-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               8.0.44 - MySQL Community Server - GPL
-- Server OS:                    Win64
-- HeidiSQL Version:             12.15.0.7171
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Dumping database structure for adviceapi
CREATE DATABASE IF NOT EXISTS `adviceapi` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `adviceapi`;

-- Dumping structure for table adviceapi.advices
CREATE TABLE IF NOT EXISTS `advices` (
  `id` int NOT NULL AUTO_INCREMENT,
  `advice_description` text NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table adviceapi.advices: ~10 rows (approximately)
INSERT IGNORE INTO `advices` (`id`, `advice_description`) VALUES
	(1, 'Stay consistent even when motivation fades. Discipline builds results.'),
	(2, 'Do not compare your progress with others. Focus on your own journey.'),
	(3, 'Save at least 10% of everything you earn. Your future self will thank you.'),
	(4, 'Listen more than you speak. You learn more that way.'),
	(5, 'Invest in skills that increase your value, not just your income.'),
	(6, 'Failure is feedback, not the end of the road.'),
	(7, 'Protect your peace. Not every argument deserves your attention.'),
	(8, 'Health is wealth. Take care of your body and mind.'),
	(9, 'Build relationships, not just networks.'),
	(10, 'Start before you feel ready. Growth happens in motion.');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
