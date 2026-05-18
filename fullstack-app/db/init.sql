USE mydb;
 
CREATE TABLE IF NOT EXISTS products (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(200)  NOT NULL,
    category    VARCHAR(100)  NOT NULL,
    price       DECIMAL(10,2) NOT NULL,
    stock       INT           NOT NULL DEFAULT 0,
    description TEXT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
 
INSERT INTO products (name, category, price, stock, description) VALUES
('Wireless Headphones',     'Electronics', 149.99, 85,  'Over-ear, noise-cancelling, 30h battery'),
('Mechanical Keyboard',     'Electronics',  89.99, 120, 'RGB backlit, tactile switches, USB-C'),
('Bluetooth Speaker',       'Electronics',  59.99, 200, 'Waterproof, 360 sound, 20h playtime'),
('Smartwatch Pro',          'Electronics', 229.99, 60,  'Heart rate, GPS, AMOLED display'),
('Denim Jacket',            'Clothing',     79.99, 150, 'Classic blue denim, relaxed fit, XS-XXL'),
('Running Sneakers',        'Clothing',    109.99, 90,  'Lightweight mesh, responsive foam sole'),
('Merino Wool Sweater',     'Clothing',     89.99, 110, 'Ultra-soft, temperature-regulating'),
('Espresso Machine',        'Kitchen',     299.99, 40,  '15-bar pressure, built-in grinder'),
('Cast Iron Skillet 10in',  'Kitchen',      44.99, 75,  'Pre-seasoned, oven-safe to 500F'),
('Adjustable Dumbbell Set', 'Sports',      299.99, 35,  'Space-saving, replaces 15 pairs of weights');
 
