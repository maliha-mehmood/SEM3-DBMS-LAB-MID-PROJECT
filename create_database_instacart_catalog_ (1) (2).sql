-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Oct 17, 2026 at 08:33 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `create database instacart_catalog;`
--

-- --------------------------------------------------------

--
-- Table structure for table `attributes`
--

CREATE TABLE `attributes` (
  `attribute_id` int(11) NOT NULL,
  `attribute_name` varchar(100) NOT NULL,
  `data_type` varchar(30) NOT NULL,
  `description` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `attributes`
--

INSERT INTO `attributes` (`attribute_id`, `attribute_name`, `data_type`, `description`) VALUES
(1, 'Calories', 'number', 'Energy per serving'),
(2, 'Protein', 'number', 'Protein in grams'),
(3, 'Ingredients', 'text', 'List of ingredients'),
(4, 'Dietary Label', 'text', 'Dietary classification'),
(5, 'Allergens', 'text', 'Known allergens');

-- --------------------------------------------------------

--
-- Table structure for table `brands`
--

CREATE TABLE `brands` (
  `brand_id` int(11) NOT NULL,
  `brand_name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `brands`
--

INSERT INTO `brands` (`brand_id`, `brand_name`) VALUES
(2, 'Daily Choice'),
(1, 'Fresh Farms'),
(3, 'Green Basket');

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `category_id` int(11) NOT NULL,
  `category_name` varchar(100) NOT NULL,
  `parent_category_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`category_id`, `category_name`, `parent_category_id`) VALUES
(1, 'Fruits', NULL),
(2, 'Vegetables', NULL),
(3, 'Dairy', NULL),
(4, 'Beverages', NULL),
(5, 'Snacks', NULL),
(6, 'Household Essentials', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `extraction_errors`
--

CREATE TABLE `extraction_errors` (
  `error_id` int(11) NOT NULL,
  `run_id` int(11) NOT NULL,
  `error_type` varchar(100) NOT NULL,
  `error_message` text NOT NULL,
  `error_timestamp` timestamp NOT NULL DEFAULT current_timestamp(),
  `resolved` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `extraction_errors`
--

INSERT INTO `extraction_errors` (`error_id`, `run_id`, `error_type`, `error_message`, `error_timestamp`, `resolved`) VALUES
(1, 2, 'Low confidence', 'Nutrition information needs manual verification', '2026-10-17 14:59:51', 1);

-- --------------------------------------------------------

--
-- Table structure for table `extraction_results`
--

CREATE TABLE `extraction_results` (
  `result_id` int(11) NOT NULL,
  `run_id` int(11) NOT NULL,
  `attribute_id` int(11) NOT NULL,
  `extracted_value` text DEFAULT NULL,
  `confidence_score` decimal(5,4) DEFAULT NULL,
  `review_status` varchar(20) DEFAULT 'pending',
  `verified_value` text DEFAULT NULL,
  `reviewed_at` timestamp NULL DEFAULT NULL
) ;

--
-- Dumping data for table `extraction_results`
--

INSERT INTO `extraction_results` (`result_id`, `run_id`, `attribute_id`, `extracted_value`, `confidence_score`, `review_status`, `verified_value`, `reviewed_at`) VALUES
(1, 1, 1, '150', 0.9500, 'approved', '150', NULL),
(2, 1, 2, '8', 0.9000, 'approved', '8', NULL),
(3, 2, 1, '110', 0.7000, 'approved', '110', '2026-10-17 15:09:27'),
(4, 2, 3, 'Apple juice concentrate', 0.6500, 'pending', NULL, NULL),
(5, 3, 1, '160', 0.9800, 'approved', '160', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `extraction_runs`
--

CREATE TABLE `extraction_runs` (
  `run_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `model_name` varchar(100) NOT NULL,
  `source_type` varchar(30) NOT NULL,
  `run_status` varchar(30) DEFAULT 'pending',
  `started_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `completed_at` timestamp NULL DEFAULT NULL,
  `overall_accuracy` decimal(5,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `extraction_runs`
--

INSERT INTO `extraction_runs` (`run_id`, `product_id`, `model_name`, `source_type`, `run_status`, `started_at`, `completed_at`, `overall_accuracy`) VALUES
(1, 1, 'Demo-LLM', 'description', 'completed', '2026-10-17 14:58:31', NULL, NULL),
(2, 2, 'Demo-LLM', 'image', 'completed', '2026-10-17 14:58:31', NULL, NULL),
(3, 3, 'Demo-LLM', 'description', 'completed', '2026-10-17 14:58:31', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `product_id` int(11) NOT NULL,
  `product_name` varchar(200) NOT NULL,
  `brand_id` int(11) DEFAULT NULL,
  `category_id` int(11) DEFAULT NULL,
  `product_size` varchar(50) DEFAULT NULL,
  `weight_value` decimal(10,2) DEFAULT NULL,
  `weight_unit` varchar(20) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `ingredients` text DEFAULT NULL,
  `nutritional_info` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`nutritional_info`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`product_id`, `product_name`, `brand_id`, `category_id`, `product_size`, `weight_value`, `weight_unit`, `description`, `ingredients`, `nutritional_info`, `created_at`, `updated_at`) VALUES
(1, 'Whole Milk', 2, 3, '1 litre', 1000.00, 'g', 'Full cream milk', 'Milk', '{\"calories\":150,\"protein_g\":8,\"fat_g\":8}', '2026-10-17 14:56:38', '2026-10-17 14:56:38'),
(2, 'Apple Juice', 1, 4, '1 litre', 1000.00, 'g', 'Apple juice drink', 'Water, apple juice concentrate', '{\"calories\":110,\"protein_g\":0,\"fat_g\":0}', '2026-10-17 14:56:38', '2026-10-17 14:56:38'),
(3, 'Potato Chips', 3, 5, '150 grams', 150.00, 'g', 'Crispy salted potato chips', 'Potatoes, oil, salt', '{\"calories\":160,\"protein_g\":2,\"fat_g\":10}', '2026-10-17 14:56:38', '2026-10-17 14:56:38');

-- --------------------------------------------------------

--
-- Table structure for table `product_attributes`
--

CREATE TABLE `product_attributes` (
  `product_attribute_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `attribute_id` int(11) NOT NULL,
  `attribute_value` text NOT NULL,
  `verification_status` varchar(20) DEFAULT 'verified',
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `product_attributes`
--

INSERT INTO `product_attributes` (`product_attribute_id`, `product_id`, `attribute_id`, `attribute_value`, `verification_status`, `updated_at`) VALUES
(1, 1, 1, '150', 'verified', '2026-10-17 14:58:02'),
(2, 1, 2, '8', 'verified', '2026-10-17 14:58:02'),
(3, 1, 3, 'Milk', 'verified', '2026-10-17 14:58:02'),
(4, 2, 1, '110', 'verified', '2026-10-17 14:58:02'),
(5, 2, 4, 'Not assessed', 'verified', '2026-10-17 14:58:02'),
(6, 3, 1, '160', 'verified', '2026-10-17 14:58:02'),
(7, 3, 5, 'Not assessed', 'verified', '2026-10-17 14:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `product_images`
--

CREATE TABLE `product_images` (
  `image_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `image_url` varchar(500) NOT NULL,
  `image_type` varchar(50) DEFAULT NULL,
  `uploaded_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `product_images`
--

INSERT INTO `product_images` (`image_id`, `product_id`, `image_url`, `image_type`, `uploaded_at`) VALUES
(1, 1, 'images/whole_milk.jpg', 'product', '2026-10-17 14:57:19'),
(2, 2, 'images/apple_juice.jpg', 'product', '2026-10-17 14:57:19'),
(3, 3, 'images/potato_chips.jpg', 'product', '2026-10-17 14:57:19');

-- --------------------------------------------------------

--
-- Table structure for table `stores`
--

CREATE TABLE `stores` (
  `store_id` int(11) NOT NULL,
  `store_name` varchar(150) NOT NULL,
  `location` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `stores`
--

INSERT INTO `stores` (`store_id`, `store_name`, `location`) VALUES
(1, 'City Grocery', 'Karachi'),
(2, 'Fresh Mart', 'Lahore'),
(3, 'Daily Superstore', 'Islamabad');

-- --------------------------------------------------------

--
-- Table structure for table `store_products`
--

CREATE TABLE `store_products` (
  `store_product_id` int(11) NOT NULL,
  `store_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `currency` char(3) DEFAULT 'PKR',
  `availability_status` varchar(30) DEFAULT 'available'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `store_products`
--

INSERT INTO `store_products` (`store_product_id`, `store_id`, `product_id`, `price`, `currency`, `availability_status`) VALUES
(1, 1, 1, 250.00, 'PKR', 'available'),
(2, 1, 2, 300.00, 'PKR', 'available'),
(3, 2, 1, 260.00, 'PKR', 'available'),
(4, 2, 3, 180.00, 'PKR', 'available'),
(5, 3, 2, 310.00, 'PKR', 'available');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `attributes`
--
ALTER TABLE `attributes`
  ADD PRIMARY KEY (`attribute_id`),
  ADD UNIQUE KEY `attribute_name` (`attribute_name`);

--
-- Indexes for table `brands`
--
ALTER TABLE `brands`
  ADD PRIMARY KEY (`brand_id`),
  ADD UNIQUE KEY `brand_name` (`brand_name`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`category_id`),
  ADD UNIQUE KEY `category_name` (`category_name`),
  ADD KEY `parent_category_id` (`parent_category_id`);

--
-- Indexes for table `extraction_errors`
--
ALTER TABLE `extraction_errors`
  ADD PRIMARY KEY (`error_id`),
  ADD KEY `run_id` (`run_id`),
  ADD KEY `idx_error_resolved` (`resolved`);

--
-- Indexes for table `extraction_results`
--
ALTER TABLE `extraction_results`
  ADD PRIMARY KEY (`result_id`),
  ADD KEY `run_id` (`run_id`),
  ADD KEY `attribute_id` (`attribute_id`),
  ADD KEY `idx_review_status` (`review_status`);

--
-- Indexes for table `extraction_runs`
--
ALTER TABLE `extraction_runs`
  ADD PRIMARY KEY (`run_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`product_id`),
  ADD UNIQUE KEY `uq_product_name_brand` (`product_name`,`brand_id`),
  ADD KEY `brand_id` (`brand_id`),
  ADD KEY `category_id` (`category_id`),
  ADD KEY `idx_product_name` (`product_name`);

--
-- Indexes for table `product_attributes`
--
ALTER TABLE `product_attributes`
  ADD PRIMARY KEY (`product_attribute_id`),
  ADD UNIQUE KEY `product_id` (`product_id`,`attribute_id`),
  ADD KEY `attribute_id` (`attribute_id`);

--
-- Indexes for table `product_images`
--
ALTER TABLE `product_images`
  ADD PRIMARY KEY (`image_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `stores`
--
ALTER TABLE `stores`
  ADD PRIMARY KEY (`store_id`);

--
-- Indexes for table `store_products`
--
ALTER TABLE `store_products`
  ADD PRIMARY KEY (`store_product_id`),
  ADD UNIQUE KEY `store_id` (`store_id`,`product_id`),
  ADD KEY `product_id` (`product_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `attributes`
--
ALTER TABLE `attributes`
  MODIFY `attribute_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `brands`
--
ALTER TABLE `brands`
  MODIFY `brand_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `category_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `extraction_errors`
--
ALTER TABLE `extraction_errors`
  MODIFY `error_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `extraction_results`
--
ALTER TABLE `extraction_results`
  MODIFY `result_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `extraction_runs`
--
ALTER TABLE `extraction_runs`
  MODIFY `run_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `product_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `product_attributes`
--
ALTER TABLE `product_attributes`
  MODIFY `product_attribute_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `product_images`
--
ALTER TABLE `product_images`
  MODIFY `image_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `stores`
--
ALTER TABLE `stores`
  MODIFY `store_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `store_products`
--
ALTER TABLE `store_products`
  MODIFY `store_product_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `categories`
--
ALTER TABLE `categories`
  ADD CONSTRAINT `categories_ibfk_1` FOREIGN KEY (`parent_category_id`) REFERENCES `categories` (`category_id`);

--
-- Constraints for table `extraction_errors`
--
ALTER TABLE `extraction_errors`
  ADD CONSTRAINT `extraction_errors_ibfk_1` FOREIGN KEY (`run_id`) REFERENCES `extraction_runs` (`run_id`);

--
-- Constraints for table `extraction_results`
--
ALTER TABLE `extraction_results`
  ADD CONSTRAINT `extraction_results_ibfk_1` FOREIGN KEY (`run_id`) REFERENCES `extraction_runs` (`run_id`),
  ADD CONSTRAINT `extraction_results_ibfk_2` FOREIGN KEY (`attribute_id`) REFERENCES `attributes` (`attribute_id`);

--
-- Constraints for table `extraction_runs`
--
ALTER TABLE `extraction_runs`
  ADD CONSTRAINT `extraction_runs_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`);

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`brand_id`) REFERENCES `brands` (`brand_id`),
  ADD CONSTRAINT `products_ibfk_2` FOREIGN KEY (`category_id`) REFERENCES `categories` (`category_id`);

--
-- Constraints for table `product_attributes`
--
ALTER TABLE `product_attributes`
  ADD CONSTRAINT `product_attributes_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`),
  ADD CONSTRAINT `product_attributes_ibfk_2` FOREIGN KEY (`attribute_id`) REFERENCES `attributes` (`attribute_id`);

--
-- Constraints for table `product_images`
--
ALTER TABLE `product_images`
  ADD CONSTRAINT `product_images_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`);

--
-- Constraints for table `store_products`
--
ALTER TABLE `store_products`
  ADD CONSTRAINT `store_products_ibfk_1` FOREIGN KEY (`store_id`) REFERENCES `stores` (`store_id`),
  ADD CONSTRAINT `store_products_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
