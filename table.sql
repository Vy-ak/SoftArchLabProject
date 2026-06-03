-- 1. AUTH SERVICE TABLES

-- Tabel users
CREATE TABLE users (
    user_id VARCHAR(36) PRIMARY KEY,
    username VARCHAR(55) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(55) NOT NULL,
    country VARCHAR(55) NOT NULL,
    role VARCHAR(25) NOT NULL
);

-- 2. GAME SERVICE TABLES
-- Tabel games
CREATE TABLE games (
    game_id VARCHAR(36) PRIMARY KEY,
    game_name VARCHAR(255) NOT NULL,
    description VARCHAR(255) NOT NULL
);

-- Tabel run_categories
CREATE TABLE run_categories (
    run_category_id VARCHAR(36) PRIMARY KEY,
    game_id VARCHAR(36) NOT NULL,
    run_category_name VARCHAR(255) NOT NULL
);

-- 3. RUN SERVICE TABLES
-- Tabel runs
CREATE TABLE runs (
    run_id VARCHAR(36) PRIMARY KEY,
    run_category_id VARCHAR(36) NOT NULL,
    user_id VARCHAR(36) NOT NULL,
    vod_url VARCHAR(255) NOT NULL,
    run_duration BIGINT NOT NULL,
    submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    verified_at DATETIME NULL,
    status VARCHAR(25) DEFAULT 'PENDING' NOT NULL
);

-- Tabel comments
CREATE TABLE comments (
    comment_id VARCHAR(36) PRIMARY KEY,
    run_id VARCHAR(36) NOT NULL,
    user_id VARCHAR(36) NOT NULL,
    comment VARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);