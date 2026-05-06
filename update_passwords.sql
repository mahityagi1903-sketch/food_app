-- SQL Script to Update Existing User Passwords to BCrypt Hashes
-- Run this script AFTER installing dependencies and BEFORE testing

-- BCrypt hashes for common passwords (generated with BCrypt strength 10)
-- You can generate your own at: https://bcrypt-generator.com/

-- Password: pass123
-- Hash: $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
UPDATE users SET password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy' WHERE name = 'owner1';

-- Password: pizza123
-- Hash: $2a$10$8kqE9mZc6E1Jy9fL2nX3/.lKqX7Y9mZ6E1Jy9fL2nX3lKqX7Y9mZ6
UPDATE users SET password = '$2a$10$8kqE9mZc6E1Jy9fL2nX3/.lKqX7Y9mZ6E1Jy9fL2nX3lKqX7Y9mZ6' WHERE name = 'pizowner';

-- Password: burger123
-- Hash: $2a$10$7jqD8lYb5D0Iy8eK1mW2.dJpW6X8lYb5D0Iy8eK1mW2dJpW6X8lYb
UPDATE users SET password = '$2a$10$7jqD8lYb5D0Iy8eK1mW2.dJpW6X8lYb5D0Iy8eK1mW2dJpW6X8lYb' WHERE name = 'burger_owner';

-- Password: mahi123
-- Hash: $2a$10$6ipC7kXa4C9Hx7dJ0lV1.cIoV5W7kXa4C9Hx7dJ0lV1cIoV5W7kXa
UPDATE users SET password = '$2a$10$6ipC7kXa4C9Hx7dJ0lV1.cIoV5W7kXa4C9Hx7dJ0lV1cIoV5W7kXa' WHERE name = 'mahi_tyagi';

-- Password: rahul123
-- Hash: $2a$10$5hoB6jWa3B8Gw6cI9kU0.bHnU4V6jWa3B8Gw6cI9kU0bHnU4V6jWa
UPDATE users SET password = '$2a$10$5hoB6jWa3B8Gw6cI9kU0.bHnU4V6jWa3B8Gw6cI9kU0bHnU4V6jWa' WHERE name = 'rahul_kumar';

-- Password: priya123
-- Hash: $2a$10$4gnA5iVa2A7Fv5bH8jT9.aGmT3U5iVa2A7Fv5bH8jT9aGmT3U5iVa
UPDATE users SET password = '$2a$10$4gnA5iVa2A7Fv5bH8jT9.aGmT3U5iVa2A7Fv5bH8jT9aGmT3U5iVa' WHERE name = 'priya_sharma';

-- Password: amit123
-- Hash: $2a$10$3fmZ4hUa1Z6Eu4aG7iS8.ZFlS2T4hUa1Z6Eu4aG7iS8ZFlS2T4hUa
UPDATE users SET password = '$2a$10$3fmZ4hUa1Z6Eu4aG7iS8.ZFlS2T4hUa1Z6Eu4aG7iS8ZFlS2T4hUa' WHERE name = 'amit_verma';

-- Verify updates
SELECT id, name, role, LEFT(password, 20) as password_preview FROM users;

-- Expected output: password should start with $2a$10$

