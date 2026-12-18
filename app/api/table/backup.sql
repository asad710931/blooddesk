-- MySQL dump 10.13  Distrib 26.10.0, for macos27.0 (arm64)
--
-- Host: localhost    Database: donor_intel
-- ------------------------------------------------------
-- Server version	26.10.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
SET @MYSQLDUMP_TEMP_LOG_BIN = @@SESSION.SQL_LOG_BIN;
SET @@SESSION.SQL_LOG_BIN= 0;

--
-- GTID state at the beginning of the backup 
--

SET @@GLOBAL.GTID_PURGED=/*!80000 '+'*/ '4d72f1ba-d75f-11f1-ab9a-aa91d579dff2:1-596';

--
-- Table structure for table `donations`
--

DROP TABLE IF EXISTS `donations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `donations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `donor_id` char(36) NOT NULL,
  `donation_type` enum('Blood','Plasma','Platelets') NOT NULL DEFAULT 'Blood',
  `place_of_donation` varchar(255) DEFAULT NULL,
  `donated_to` varchar(36) NOT NULL,
  `amount` decimal(10,2) DEFAULT NULL,
  `added_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `status` enum('done','schedule','pending') NOT NULL,
  `donated_at` date DEFAULT NULL,
  `verify` enum('1','0') NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`),
  KEY `donor_id` (`donor_id`),
  CONSTRAINT `donations_ibfk_1` FOREIGN KEY (`donor_id`) REFERENCES `users` (`uuid`)
) ENGINE=InnoDB AUTO_INCREMENT=85 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `donations`
--

LOCK TABLES `donations` WRITE;
/*!40000 ALTER TABLE `donations` DISABLE KEYS */;
INSERT INTO `donations` VALUES (4,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Blood','CMC','ALI',450.00,'2026-11-06 21:31:50','done','2026-08-04','1'),(5,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Platelets','Red Cross','Claire John',450.00,'2026-11-06 21:34:01','done','2026-10-07','1'),(6,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Blood','CMC','No Name',450.00,'2026-11-06 21:36:05','done','2026-10-13','1'),(10,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Blood','CMC','Abdur Karim',450.00,'2026-11-07 08:53:58','done','2026-11-04','1'),(11,'00e6cef5-eb3a-4a48-bc63-cfc74198251c','Platelets','fgfgf','fff',450.00,'2026-11-07 11:46:48','done','2026-11-07','1'),(12,'00e6cef5-eb3a-4a48-bc63-cfc74198251c','Blood','BBCL','Ali Murad',350.00,'2026-11-07 19:07:20','done','2026-11-08','1'),(13,'2a89e091-061b-4d6a-b5f3-a0afcea48ee8','Plasma','BBCL','Asuk Elahi',140.00,'2026-11-07 19:34:53','done','2026-11-01','1'),(16,'00e6cef5-eb3a-4a48-bc63-cfc74198251c','Plasma','CMC','Asad',250.00,'2026-11-13 08:52:12','done','2026-11-13','1'),(17,'7bc484ab-edfb-4d9b-a519-d86246b30a73','Blood','jhk','kjshkjs',450.00,'2026-11-13 08:57:07','done','2026-11-01','1'),(19,'2a89e091-061b-4d6a-b5f3-a0afcea48ee8','Plasma','vvv','12c',450.00,'2026-11-15 18:18:29','done','2026-11-16','1'),(20,'7bc484ab-edfb-4d9b-a519-d86246b30a73','Plasma','Chittagong Medical College','Asuk',240.00,'2026-11-19 07:58:38','done','2026-11-19','1'),(23,'3149dd1e-8018-4d77-994a-cd3c795e18be','Blood','MCL','Random',450.00,'2026-11-20 13:05:47','done','2026-11-20','1'),(24,'c2374d13-efae-4372-9d27-fa25f0b44c98','Blood','CMC','Mannan',450.00,'2026-11-20 13:24:33','done','2026-11-20','1'),(73,'d977e1e9-3c4f-43a2-9eb3-90bb8f707f98','Blood','CMC','Jilhan',450.00,'2026-11-29 14:09:02','done','2026-10-15','1'),(74,'23d10060-2e2e-4e58-9983-8fdffa5a3aa5','Blood','CMC','Murad Ali',450.00,'2026-11-30 08:01:30','done','2000-05-28','1'),(75,'23d10060-2e2e-4e58-9983-8fdffa5a3aa5','Plasma','CMC','Eisrafil',450.00,'2026-11-30 08:02:30','done','2026-12-01','1'),(80,'3d951b17-e709-4ba4-aa2f-2792455f4186','Blood','cmc','apik',450.00,'2026-12-01 14:00:49','done','2026-12-01','1'),(81,'b2b74b29-49f7-4763-ac66-448fc3c784f4','Blood','CMC','Riyad',350.00,'2026-12-06 10:30:49','done','2026-12-06','1'),(82,'cc81d19c-1b57-48d3-9e4a-8f75801ca78a','Plasma','BCCUL','Munna MIa',248.00,'2026-12-08 07:58:25','done','2026-12-08','1'),(83,'a9f0db62-fb07-4145-b619-9dac3653c807','Plasma','CUET MEDICAL','Arian Khan',250.00,'2026-12-08 08:18:49','done','2026-12-09','1'),(84,'64c4a862-bd52-48df-af7b-8467b0076821','Plasma','MNM','Lon',450.00,'2026-12-12 20:45:11','done','2026-12-11','1');
/*!40000 ALTER TABLE `donations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `locations`
--
--
-- Dumping data for table `locations`
--

LOCK TABLES `locations` WRITE;
/*!40000 ALTER TABLE `locations` DISABLE KEYS */;
/*!40000 ALTER TABLE `locations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `passRec`
--

DROP TABLE IF EXISTS `passRec`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `passRec` (
  `id` int NOT NULL AUTO_INCREMENT,
  `uuid` char(36) NOT NULL,
  `name` varchar(255) NOT NULL,
  `contact_number` varchar(15) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `request_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=77 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `passRec`
--

LOCK TABLES `passRec` WRITE;
/*!40000 ALTER TABLE `passRec` DISABLE KEYS */;
INSERT INTO `passRec` VALUES (1,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad','+8801601710931','asad710931@gmail.com','2026-11-17 19:06:45'),(2,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad','+8801601710931','asad710931@gmail.com','2026-11-17 19:09:18'),(3,'859d030d-dea6-4a71-9197-00c31497a1f7','dkfhslh','1212121212','','2026-11-18 10:47:38'),(4,'859d030d-dea6-4a71-9197-00c31497a1f7','dkfhslh','1212121212','','2026-11-18 10:47:39'),(5,'859d030d-dea6-4a71-9197-00c31497a1f7','dkfhslh','1212121212','','2026-11-18 10:50:50'),(6,'bca24c60-c8b5-400a-a564-e7f16b9a5107','null34','22222222222','d343','2026-11-18 10:52:45'),(7,'917aad55-dcbb-483b-a5ac-80440b475ec7','ddd','+-1w11111111111','','2026-11-18 10:54:01'),(8,'917aad55-dcbb-483b-a5ac-80440b475ec7','ddd','+-1w11111111111','','2026-11-18 10:55:40'),(9,'917aad55-dcbb-483b-a5ac-80440b475ec7','ddd','+-1w11111111111','','2026-11-18 10:55:41'),(10,'917aad55-dcbb-483b-a5ac-80440b475ec7','ddd','+-1w11111111111','','2026-11-18 10:55:58'),(11,'98d2d774-5826-4eaa-90aa-c5a9fd6a50e9','333','3333333','','2026-11-18 10:56:22'),(12,'f5032699-ed0c-4397-86d3-880e545acdcf','Roki ','1111111111','','2026-11-18 11:09:39'),(13,'f5032699-ed0c-4397-86d3-880e545acdcf','Roki ','1111111111','','2026-11-18 11:11:48'),(14,'f5032699-ed0c-4397-86d3-880e545acdcf','Roki ','1111111111','','2026-11-18 11:21:54'),(15,'98d2d774-5826-4eaa-90aa-c5a9fd6a50e9','333','3333333','','2026-11-18 11:22:19'),(16,'859d030d-dea6-4a71-9197-00c31497a1f7','dkfhslh','1212121212','','2026-11-18 11:34:49'),(17,'7bc484ab-edfb-4d9b-a519-d86246b30a73','Md Hakim','+01999393049','','2026-11-18 11:50:24'),(18,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-18 11:58:27'),(19,'7bc484ab-edfb-4d9b-a519-d86246b30a73','Md Hakim','+01999393049','','2026-11-18 12:07:40'),(20,'d985d6ad-f934-4555-8c43-b6fcb644df03','erer','33333333334343','','2026-11-18 16:37:21'),(54,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 07:56:07'),(55,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 10:44:32'),(56,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 10:45:10'),(57,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 10:46:36'),(58,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 10:48:28'),(59,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 10:49:46'),(60,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 10:52:02'),(61,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 10:52:15'),(62,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 11:00:37'),(63,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 11:00:41'),(64,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 11:04:18'),(65,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 11:06:34'),(66,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 11:08:20'),(67,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 11:15:15'),(68,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-19 11:18:43'),(69,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-20 08:03:36'),(70,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-11-20 08:04:12'),(71,'c5daa11c-0430-417c-afa3-7f8896eac86e','Md Asad Ali','+8801919710931','','2026-11-20 08:05:19'),(72,'548faaea-7d50-4896-b3b9-b1698c26aa43','Md Asad','01601710931','asad7109313@gmail.com','2026-11-26 21:08:20'),(73,'c5daa11c-0430-417c-afa3-7f8896eac86e','Md Asad Ali','+8801919710931','','2026-12-06 09:18:09'),(74,'c5daa11c-0430-417c-afa3-7f8896eac86e','Md Asad Ali','+8801919710931','','2026-12-06 09:19:29'),(75,'c5daa11c-0430-417c-afa3-7f8896eac86e','Md Asad Ali','+8801919710931','','2026-12-06 09:19:58'),(76,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','2026-12-13 20:24:36');
/*!40000 ALTER TABLE `passRec` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `request`
--

DROP TABLE IF EXISTS `request`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `request` (
  `id` int NOT NULL AUTO_INCREMENT,
  `donor_id` char(36) NOT NULL,
  `message` text,
  `request_from` varchar(47) DEFAULT NULL,
  `contact_number` varchar(15) DEFAULT NULL,
  `blood_group` varchar(3) NOT NULL,
  `location` varchar(200) DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `requested_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `country` varchar(46) DEFAULT NULL,
  `needby` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `donor_id` (`donor_id`),
  CONSTRAINT `request_ibfk_1` FOREIGN KEY (`donor_id`) REFERENCES `users` (`uuid`)
) ENGINE=InnoDB AUTO_INCREMENT=133 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `request`
--

LOCK TABLES `request` WRITE;
/*!40000 ALTER TABLE `request` DISABLE KEYS */;
INSERT INTO `request` VALUES (1,'00e6cef5-eb3a-4a48-bc63-cfc74198251c','ddd','Asuk Elahi 1','+880171234567','A+','dfdf',NULL,'2026-11-13 11:07:18',NULL,'2026-11-12 18:00:00'),(2,'7bc484ab-edfb-4d9b-a519-d86246b30a73','For Child 3 years old','Md Hakim','+01999393049','AB+','Chittagong',NULL,'2026-11-13 11:25:15','Bangladesh','2026-11-19 18:00:00'),(3,'00e6cef5-eb3a-4a48-bc63-cfc74198251c','wwwsdsd','Asuk Elahi 1','+880171234567','A+','ww',NULL,'2026-11-13 11:51:46',NULL,'2026-11-27 18:00:00'),(4,'7bc484ab-edfb-4d9b-a519-d86246b30a73','fff','Md Hakim','+01999393049','A-','ffff',NULL,'2026-11-13 12:12:53','Bangladesh','2026-11-12 18:00:00'),(5,'7bc484ab-edfb-4d9b-a519-d86246b30a73','ffff','Md Hakim','+01999393049','A+','fff',NULL,'2026-11-13 12:13:17','Bangladesh','2026-11-12 18:00:00'),(16,'00e6cef5-eb3a-4a48-bc63-cfc74198251c','RAj','Asuk Elahi 1','+880171234567','B+','CTG',NULL,'2026-11-14 20:12:04',NULL,'2026-11-14 18:00:00'),(67,'00e6cef5-eb3a-4a48-bc63-cfc74198251c','Need b+ for new born baby in incabuteer','Asuk Elahi 1','+880171234567','B+','Dhaka Medical',NULL,'2026-11-15 10:18:07',NULL,'2026-11-14 18:00:00'),(68,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Need emergency blood for 12 years old child in Chittagong','Md Asad','+8801601710931','B+','CMC',NULL,'2026-11-15 10:22:49','Bangladesh','2026-11-16 18:00:00'),(69,'7bc484ab-edfb-4d9b-a519-d86246b30a73','Please help cure people from road accient ','Md Hakim','+01999393049','A+','Chittagong Medical',NULL,'2026-11-15 10:36:29','Bangladesh','2026-11-24 18:00:00'),(70,'3149dd1e-8018-4d77-994a-cd3c795e18be','Some one need blood for a child ','Azad khan','+8801818881234','A+','Pahartali BBCL',NULL,'2026-11-20 08:26:50',NULL,'2026-11-23 18:00:00'),(122,'3149dd1e-8018-4d77-994a-cd3c795e18be','Need NoW','Md Azad khan','+8801818881234','B+','CMC',NULL,'2026-11-22 09:20:39',NULL,'2026-11-14 18:00:00'),(123,'3149dd1e-8018-4d77-994a-cd3c795e18be','s','Md Azad khan','+8801818881234','B+','ss',NULL,'2026-11-22 09:21:24',NULL,'2026-11-22 18:00:00'),(124,'3149dd1e-8018-4d77-994a-cd3c795e18be','hhhh','Md Azad khan','+8801818881234','B+','rrrr',NULL,'2026-11-22 09:41:04',NULL,'2026-11-23 18:00:00'),(125,'3149dd1e-8018-4d77-994a-cd3c795e18be','nnnnn','Md Azad khan','+8801818881234','B+','NUKK',NULL,'2026-11-22 09:41:56',NULL,'2026-11-29 18:00:00'),(126,'c2374d13-efae-4372-9d27-fa25f0b44c98','Need Blood in Noapara Cosmic Hospital','Md Tipu Khan','+8801639221705','B+','Cosmic Hospital',NULL,'2026-11-22 09:50:31',NULL,'2026-11-29 18:00:00'),(128,'c2374d13-efae-4372-9d27-fa25f0b44c98','Need ergent blood for kids','Md Tipu Khan','+8801639221705','O+','CMC',NULL,'2026-11-22 11:08:23',NULL,'2026-11-24 18:00:00'),(129,'4c8335ee-250a-45b5-a4d9-488e0adfca14','Need for child','Hridoy khan','+8801832209543','B+','BNM',NULL,'2026-12-06 19:19:14','Bangladesh','2026-12-09 18:00:00'),(130,'c2374d13-efae-4372-9d27-fa25f0b44c98','Need blood in Chittagong ','Md Tipu Khan','+8801639221705','B-','Ctg red crossend',NULL,'2026-12-08 13:46:36','Bangladesh','2026-12-07 18:00:00'),(131,'a9f0db62-fb07-4145-b619-9dac3653c807','Need for a child','Md. Ariful Islam','+8801815116769','AB+','BBC',NULL,'2026-12-09 06:04:43','Bangladesh','2026-12-10 18:00:00'),(132,'7bc484ab-edfb-4d9b-a519-d86246b30a73','Need for Pregnant Woman','Md Hakim','+01999393049','AB+','Chittagong',NULL,'2026-12-10 08:45:04','Bangladesh','2026-12-13 18:00:00');
/*!40000 ALTER TABLE `request` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `uuid` char(36) NOT NULL,
  `name` varchar(255) NOT NULL,
  `contact_number` varchar(15) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `blood_group` varchar(3) NOT NULL,
  `gender` enum('Male','Female') NOT NULL,
  `dob` datetime DEFAULT NULL,
  `img_url` varchar(255) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `last_login` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  `visibility` enum('yes','no') NOT NULL DEFAULT 'yes',
  `active` enum('1','0') NOT NULL DEFAULT '1',
  `verify` enum('1','0') NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uuid` (`uuid`),
  UNIQUE KEY `contact_number` (`contact_number`),
  UNIQUE KEY `email` (`email`),
  KEY `idx_lat_lng` (`latitude`,`longitude`)
) ENGINE=InnoDB AUTO_INCREMENT=159 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (2,'c5daa11c-0430-417c-afa3-7f8896eac86e','Md Asad Ali','+8801919710931',NULL,'A+','Male',NULL,NULL,NULL,NULL,NULL,'Md710931',NULL,'2026-11-03 11:25:03',NULL,NULL,'yes','1',NULL,'1'),(6,'77c169d1-b1ef-48cd-a48c-57055e635843','Rafat','0181834322','dfdfd@gmail.com','A+','Female','Pahartali,Raozan Pahartali Rd, Raozan, Bangladesh',NULL,'Chittagong','Bangladesh',NULL,'$2b$10$sWDqB4xsUl01E6uTVh/EFuYb.hHELD2PKk8MNXiyESVtNPZPcV/qi',NULL,'2026-11-04 07:51:03',NULL,NULL,'yes','1',NULL,'0'),(58,'e402a25b-d82f-4394-aed0-1e3e384f3fae','Md Asad Ali','+8801601710931','asad710931@gmail.com','A+','Male','Pahartali ','Raojan','Chittagong','Bangladesh','e402a25b-d82f-4394-aed0-1e3e384f3fae-1797583040930.webp','$2b$10$Ex48DYZq8ojB.jVmizC4jObE3u7kxw8m7ZXJJ3DxJYtR637wbK7Fq','2026-11-17 03:47:04','2026-11-05 13:56:16',NULL,NULL,'yes','1','1995-02-11 00:00:00','1'),(63,'548faaea-7d50-4896-b3b9-b1698c26aa43','Md Asad','01601710931','asad7109313@gmail.com','A+','Male','Pahartali,Raozan Pahartali Rd, Raozan, Bangladesh',NULL,'Chittagong','Bangladesh',NULL,'$2b$10$R/mlk2jJ7YUho0WHzKFg6.ggl22qtAi6CPAtN.AC9UgbfqYQT3nMK',NULL,'2026-11-05 17:14:19',NULL,NULL,'yes','1',NULL,'1'),(74,'3a65ba60-7716-4538-a58b-e2a88b1e7aac','Asuk Elahi','+880191234567',NULL,'A+','Male',NULL,NULL,NULL,NULL,NULL,'$2b$10$tjQZy7vJyl6hLDQHeSR/ceihaLFMU3Hg37uqBuxAs29wkTNScR89m',NULL,'2026-11-07 11:45:17',NULL,NULL,'yes','1',NULL,'0'),(75,'00e6cef5-eb3a-4a48-bc63-cfc74198251c','Asuk Elahi 1','+880171234567',NULL,'A+','Male',NULL,'Chittagong','Chittagong','Bangladesh','00e6cef5-eb3a-4a48-bc63-cfc74198251c-1797445297159.jpeg','$2b$10$e4mv1xrWeedajzUOdx2SEezsx8VExbT7s6IsjQdVj/ErQ8ULjiVDi','2026-11-15 04:23:22','2026-11-07 11:45:32',NULL,NULL,'yes','1',NULL,'0'),(76,'2a89e091-061b-4d6a-b5f3-a0afcea48ee8','Ali Murad','+8801900908999',NULL,'B+','Male','Pahartali, Raozan',NULL,'Chittagong','Bangladesh',NULL,'$2b$10$LUpmjtIPAII.b1p0GaKsAOFZB4NxFArcLSz6jH.VSBXQDJB6V1lSG','2026-11-15 12:17:59','2026-11-07 19:31:14',NULL,NULL,'yes','1',NULL,'0'),(77,'7bc484ab-edfb-4d9b-a519-d86246b30a73','Md Hakim','+01999393049','hakim@gmail.com','B-','Male','Pahartali, Raozan','','Chittagong','Bangladesh','7bc484ab-edfb-4d9b-a519-d86246b30a73-1797194829569.avif','$2b$10$gZ3LMmH0ye7ZVgIYWHgte.P6K02.b19O1zA0KLuZRkVi8Hm98TXJe','2026-11-15 05:19:23','2026-11-09 10:39:54',22.45784568,91.96841430,'yes','1','1995-11-23 00:00:00','0'),(82,'3149dd1e-8018-4d77-994a-cd3c795e18be','Md Azad khan','+8801818881234',NULL,'B+','Male',NULL,NULL,'Chittagong','Bangladesh','3149dd1e-8018-4d77-994a-cd3c795e18be-1797195658307.jpeg','$2b$10$4ynCWBCuJ7G3REIlHl7DteezOaT9d59/qQL41rTsvuOsqvyygYCCC',NULL,'2026-11-20 08:23:31',NULL,NULL,'no','1',NULL,'0'),(84,'c2374d13-efae-4372-9d27-fa25f0b44c98','Md Tipu Khan','+8801639221705',NULL,'AB-','Male','Pahartali','Raozan','Chittagong','Bangladesh','c2374d13-efae-4372-9d27-fa25f0b44c98-1797193992205.jpeg','$2b$10$hld/fqmr4.waqy5EyvvKsOzXWOunXLCHzsgyi8Rkz8lwQtpugt2zO',NULL,'2026-11-20 13:23:23',NULL,NULL,'yes','1',NULL,'0'),(137,'49dcba8a-68e6-4ba7-9a1c-c27b8d6a67c8','Md Akib','+88071991199199',NULL,'O+','Male','Pahartali','Raojān','Chittagong','Bangladesh','49dcba8a-68e6-4ba7-9a1c-c27b8d6a67c8-1797582676263.webp','$2b$10$EUxE4EYnXq6TwZm6BkxtQeCS/XRUTomwsOHyKbH8S9x7Bl9rFcv9y',NULL,'2026-11-28 10:26:01',22.53510000,91.91920000,'yes','1','2009-05-26 00:00:00','0'),(138,'fad73366-c26c-4439-9459-6c6b6f7c433e','Md Shaimon','+8801836363527',NULL,'O+','Male',NULL,'Raojān','Chittagong','Bangladesh','fad73366-c26c-4439-9459-6c6b6f7c433e-1797445246024.jpeg','$2b$10$LU9rru9KzFCdSdl1vaGsleQSNOAsojAaaFXxwQTxQOSjYTv645PnC',NULL,'2026-11-28 11:47:27',22.53510000,91.91920000,'yes','1',NULL,'1'),(139,'79c4bb8e-3fd9-4b01-a465-2afff9ba65eb','Asuk Elahi','+8801828565195',NULL,'A+','Male',NULL,'Raojān','Chittagong','Bangladesh','79c4bb8e-3fd9-4b01-a465-2afff9ba65eb-1797446732639.jpeg','$2b$10$raz3VFTn1idtcWeA55yii.nZdykxqOA5hH40Qw9pu7zyQg94D6T1a',NULL,'2026-11-29 08:34:49',22.53510000,91.91920000,'yes','1',NULL,'1'),(140,'d977e1e9-3c4f-43a2-9eb3-90bb8f707f98','Ali Murad','+8801625123133',NULL,'O+','Male',NULL,'Raojān','Chittagong','Bangladesh','d977e1e9-3c4f-43a2-9eb3-90bb8f707f98-1797445722740.jpeg','$2b$10$iulrbVkR5i9hWLhR6YzgW.jwFSrTxOUSwP9KSrQZYA.KQs/mLkQyC',NULL,'2026-11-29 08:39:48',22.53510000,91.91920000,'yes','1',NULL,'1'),(141,'d6fab1c6-df3f-49b4-98b0-e56c59cda87e','Ali Raj','+8801825289214',NULL,'O-','Male',NULL,'Raojān','Chittagong','Bangladesh',NULL,'$2b$10$hGNbbrMdabcv3oldYncWeeOkvT8nzXiD4gb.ZpPIHl1v/otk5rQPO',NULL,'2026-11-29 08:40:56',22.53510000,91.91920000,'yes','1',NULL,'0'),(142,'1e398129-adb1-4d27-b9f2-d06dd8375b96','Md Tipu Khan','+8801824958210',NULL,'A+','Male',NULL,'Raojān','Chittagong','Bangladesh',NULL,'$2b$10$uClzPB59LwH8mm7m0yycD.wzlNRgt7vK7hSOf6tivZJYDa60BGzFW',NULL,'2026-11-29 08:42:51',22.53510000,91.91920000,'yes','1',NULL,'0'),(143,'c869ea59-535d-4297-879a-a3d93d2a388b','Abdul Mannan ','+8801819389584',NULL,'O+','Male',NULL,'Raojān','Chittagong','Bangladesh',NULL,'$2b$10$FsV0wjG0COQ3hpIpV0.Q9eUHmKH2rzMsUprBBRAbSip2.XM3XOvSO',NULL,'2026-11-29 08:44:25',22.53510000,91.91920000,'yes','1',NULL,'1'),(144,'749638a7-3436-46d3-8390-07919e7ccdbe','Amirul Islam Roki','+8801838455813',NULL,'A+','Male',NULL,'Raojān','Chittagong','Bangladesh',NULL,'$2b$10$cwHJf/p4OjcG.MBIiciPruycA3o2MPRuKYe0YqhqI8zItYwokxvXW',NULL,'2026-11-29 08:45:30',22.53510000,91.91920000,'yes','1',NULL,'1'),(145,'aefa3195-3f53-474b-b989-672d52aeddf0','Riyad Mostafa','+8801923602043',NULL,'O+','Male',NULL,'Raojān','Chittagong','Bangladesh',NULL,'$2b$10$RLvmjAqEGsidpunxPiQjUOrdcVyhmJL0vexkgWDG7nMPAPM13m2wi',NULL,'2026-11-29 08:48:34',22.53510000,91.91920000,'yes','1',NULL,'0'),(146,'38da66a1-5143-4af3-8383-f3126a15f8a9','Md Hakim','+8801815712615',NULL,'A+','Male',NULL,'Raojān','Chittagong','Bangladesh','38da66a1-5143-4af3-8383-f3126a15f8a9-1797445551813.jpeg','$2b$10$0um2h.IJcvjHb/9Ao9dgdOn8Fqic22HL4uYn0SRw7v4.ovZ1wxNfO',NULL,'2026-11-29 08:49:29',22.53510000,91.91920000,'yes','1',NULL,'1'),(147,'a9f0db62-fb07-4145-b619-9dac3653c807','Md. Ariful Islam','+8801815116769',NULL,'AB+','Male',NULL,'Raojān','Chittagong','Bangladesh','a9f0db62-fb07-4145-b619-9dac3653c807-1797445652527.jpeg','$2b$10$OyoGS0BGluhMro8bwaTtFO4TegqXz1DZ9VH24WpsyQj0IV7c0h2DG',NULL,'2026-11-29 08:50:27',22.53510000,91.91920000,'yes','1',NULL,'1'),(148,'129f4693-4c5b-4f6c-bfa5-a1e9b7564ee2','Md Azad','+8801880266810',NULL,'B+','Male',NULL,'Raojān','Chittagong','Bangladesh',NULL,'$2b$10$vSNVoCacaZ5dOX3wiphQE.Z8r1/jOTJaoOZI7t3i5oSLw1ODjz20u',NULL,'2026-11-29 08:51:40',22.53510000,91.91920000,'yes','1',NULL,'0'),(149,'ed4e2a89-d45f-4473-ad57-f004a4bf3733','Irfan Ali','+8801649616552',NULL,'B-','Male',NULL,'Raojān','Chittagong','Bangladesh',NULL,'$2b$10$zdHkvfb7O5R5YEhMoTXw5ewCnFv9Ni0M/.Gokbp7XZnDkmZylju2C',NULL,'2026-11-29 08:52:33',22.53510000,91.91920000,'yes','1',NULL,'0'),(150,'b2b74b29-49f7-4763-ac66-448fc3c784f4','Fahad Mostafa','+8801832209542',NULL,'O+','Male',NULL,'Raojān','Chittagong','Bangladesh','b2b74b29-49f7-4763-ac66-448fc3c784f4-1797533648734.webp','$2b$10$xbMuxHLDe5DHPRuucnD79.jWH1HZ.oqxMTG6Wa05YqPdbJ9B0yLkW',NULL,'2026-11-29 08:53:21',22.53510000,91.91920000,'yes','1',NULL,'1'),(151,'23d10060-2e2e-4e58-9983-8fdffa5a3aa5','Dolan Khan','+8801644621916',NULL,'A-','Male',NULL,'Raojān','Chittagong','Bangladesh','23d10060-2e2e-4e58-9983-8fdffa5a3aa5-1797194890055.jpg','$2b$10$CCOMmcROxpKAocYwIU06TemR3mqybNs0Zug7whgKqFzQWDp7mIZly',NULL,'2026-11-29 08:58:52',22.53510000,91.91920000,'yes','1',NULL,'0'),(152,'64c4a862-bd52-48df-af7b-8467b0076821','Murad','+8801625123134',NULL,'O+','Male',NULL,'','','','64c4a862-bd52-48df-af7b-8467b0076821-1797191077887.avif','$2b$10$9iyrxoPrNaIgBEgzTM6gCO5YH2Y7X5PghAM0eG9BR5so4KmDEXvgi',NULL,'2026-11-29 14:05:38',NULL,NULL,'yes','1',NULL,'0'),(153,'3d951b17-e709-4ba4-aa2f-2792455f4186','MD SHABED','01848341676',NULL,'O+','Male',NULL,'Raojān','Chittagong','Bangladesh',NULL,'$2b$10$/20oojHmvkv1LwkQqcYBduOx/h5ayOaxONKRgifIB/nAGaZ.IZKey',NULL,'2026-12-01 13:57:41',22.45882792,91.96868895,'no','1',NULL,'0'),(154,'4c8335ee-250a-45b5-a4d9-488e0adfca14','Hridoy khan','+8801832209543',NULL,'B+','Male',NULL,'Raojān','Chittagong','Bangladesh','4c8335ee-250a-45b5-a4d9-488e0adfca14-1797535181190.webp','$2b$10$rvZnJn3BOOgGhhAteQWjjuHLaGUWewD2p0hC.LjZcOUdGWssAZGC2',NULL,'2026-12-06 19:15:31',22.53510000,91.91920000,'yes','1','2000-06-06 00:00:00','0'),(155,'2d95018a-adbe-4dc5-9508-9bedec5a9a08','Iyasir Arafat','+8801991994944',NULL,'O+','Male',NULL,'Raojān','Chittagong','Bangladesh',NULL,'$2b$10$CBtn1LYlmpf.RyOe.FtJ6uelIrvGkqpL0nUw//iKwZLIsN3K9WGNW',NULL,'2026-12-07 10:07:48',22.53510000,91.91920000,'yes','1',NULL,'1'),(156,'cc81d19c-1b57-48d3-9e4a-8f75801ca78a','Sadia Sultana','+8801871165491',NULL,'O+','Female',NULL,'Raojān','Chittagong','Bangladesh','cc81d19c-1b57-48d3-9e4a-8f75801ca78a-1797482513888.webp','$2b$10$aK1G0ODgS.A1DysG461AUuhrS1vBHerB5CJfhL6sGNZmy66fQfaWS',NULL,'2026-12-08 07:55:28',22.53510000,91.91920000,'yes','1',NULL,'0'),(157,'3afc92c6-25b8-431d-8c79-4d2462210d37','Md Khokon ','+8801619888258',NULL,'O+','Male',NULL,'Raojān','Chittagong','Bangladesh','3afc92c6-25b8-431d-8c79-4d2462210d37-1797446632870.jpeg','$2b$10$Ewq.MkESdirYzupgdUTTreimDEYbjHHSfTxV9dg1hioCfFow/qm3q',NULL,'2026-12-14 04:34:48',22.53510000,91.91920000,'yes','1',NULL,'0'),(158,'62930125-62c4-4f46-8788-82540041d162','Raju Das','+8801641646960',NULL,'B+','Male',NULL,'Raojān','Chittagong','Bangladesh','62930125-62c4-4f46-8788-82540041d162-1797271556468.avif','$2b$10$MxuOwT0/mwNIEAHFk/ouCev4vJnBZ7.xhZrhDSQTpnfEzHs8ezvOm',NULL,'2026-12-14 18:04:07',22.53510000,91.91920000,'yes','1',NULL,'0');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
SET @@SESSION.SQL_LOG_BIN = @MYSQLDUMP_TEMP_LOG_BIN;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-18 17:38:13
