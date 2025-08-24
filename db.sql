CREATE DATABASE IF NOT EXISTS part_details;
USE part_details;

CREATE TABLE IF NOT EXISTS parts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer VARCHAR(255) NOT NULL,
  partName VARCHAR(255) NOT NULL,
  partNo VARCHAR(255) NOT NULL UNIQUE,
  material VARCHAR(255),
  weight DECIMAL(10, 2),
  process VARCHAR(255),
  loading VARCHAR(255),
  pasting VARCHAR(10),
  punching VARCHAR(10),
  patternNo INT,
  furnaceCapacity DECIMAL(10, 2),
  batchQty INT,
  totalPartWeight DECIMAL(10, 2),
  caseDepth VARCHAR(255),
  surfaceHardness VARCHAR(255),
  coreHardness VARCHAR(255),
  microstructure TEXT,
  chargePreparation TEXT,
  partPhoto LONGTEXT,
  chargePhoto LONGTEXT
);
