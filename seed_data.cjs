const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'server', 'sales.db');
if (fs.existsSync(dbPath)) fs.unlinkSync(dbPath);

const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run('CREATE TABLE sales (id INTEGER PRIMARY KEY AUTOINCREMENT, order_id TEXT, order_date TEXT, customer TEXT, product TEXT, category TEXT, quantity INTEGER, unit_price REAL, revenue REAL, profit REAL, discount REAL, state TEXT, city TEXT, region TEXT, payment_method TEXT)');

  const categories = {
    Electronics: ['Smartphone Pro Max', 'Wireless Noise-Canceling Earbuds', '4K Ultra HD Monitor', 'Mechanical Gaming Keyboard', 'Smart Watch Series X', 'Portable Bluetooth Speaker', 'High-Speed Router'],
    Furniture: ['Ergonomic Office Chair', 'Standing Electric Desk', 'Modern Minimalist Sofa', 'Wooden Dining Table', 'Bookshelf Storage Unit', 'Adjustable Desk Lamp'],
    Clothing: ['Premium Cotton Hoodie', 'Slim-Fit Denim Jeans', 'Breathable Running Shoes', 'Thermal Winter Jacket', 'Casual Polo Shirt', 'Athletic Performance Shorts'],
    Home_Kitchen: ['Espresso Coffee Machine', 'Air Fryer XL', 'Robot Vacuum Cleaner', 'Stainless Steel Cookware Set', 'Blender & Smoothie Maker'],
    Books: ['Mastering Modern Web Dev', 'Data Science & Analytics Handbook', 'The Agile Leader Blueprint', 'Minimalist Design Thinking', 'Financial Freedom Guide']
  };

  const regions = {
    North: { states: ['New York', 'Pennsylvania', 'Massachusetts'], cities: ['New York City', 'Philadelphia', 'Boston'] },
    South: { states: ['Florida', 'Texas', 'Georgia'], cities: ['Miami', 'Houston', 'Atlanta'] },
    East: { states: ['Virginia', 'Maryland', 'North Carolina'], cities: ['Richmond', 'Baltimore', 'Raleigh'] },
    West: { states: ['California', 'Washington', 'Oregon'], cities: ['Los Angeles', 'Seattle', 'Portland'] },
    Central: { states: ['Illinois', 'Ohio', 'Michigan'], cities: ['Chicago', 'Columbus', 'Detroit'] }
  };

  const customers = [
    'Acme Corp', 'GlobalTech Ltd', 'Apex Logistics', 'Nexus Innovations', 'Starlight Retail',
    'Horizon Enterprises', 'Pinnacle Group', 'Vanguard Dynamics', 'Quantum Solutions', 'Echo Systems',
    'John Smith', 'Emily Davis', 'Michael Johnson', 'Sophia Martinez', 'James Wilson',
    'Olivia Brown', 'Daniel Taylor', 'Emma Anderson', 'David Thomas', 'Sarah White',
    'Robert Harris', 'Laura Clark', 'William Lewis', 'Jessica Robinson', 'Christopher Lee'
  ];

  const paymentMethods = ['Credit Card', 'PayPal', 'Bank Transfer', 'Debit Card', 'Apple Pay'];

  db.run('BEGIN TRANSACTION');
  const stmt = db.prepare('INSERT INTO sales (order_id, order_date, customer, product, category, quantity, unit_price, revenue, profit, discount, state, city, region, payment_method) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');

  const catKeys = Object.keys(categories);
  const regionKeys = Object.keys(regions);

  const startDate = new Date('2024-01-01').getTime();
  const endDate = new Date('2025-12-31').getTime();

  console.log('Generating 25,000 records...');
  for (let i = 1; i <= 25000; i++) {
    const orderId = 'ORD-' + String(i).padStart(6, '0');
    const randTime = startDate + Math.random() * (endDate - startDate);
    const orderDate = new Date(randTime).toISOString().split('T')[0];
    const customer = customers[Math.floor(Math.random() * customers.length)];
    const catKey = catKeys[Math.floor(Math.random() * catKeys.length)];
    const category = catKey === 'Home_Kitchen' ? 'Home & Kitchen' : catKey;
    const productList = categories[catKey];
    const product = productList[Math.floor(Math.random() * productList.length)];
    
    const quantity = Math.floor(Math.random() * 10) + 1;
    let basePrice = 20;
    if (catKey === 'Electronics') basePrice = 150 + Math.random() * 800;
    else if (catKey === 'Furniture') basePrice = 80 + Math.random() * 500;
    else if (catKey === 'Clothing') basePrice = 25 + Math.random() * 100;
    else if (catKey === 'Home_Kitchen') basePrice = 40 + Math.random() * 250;
    else if (catKey === 'Books') basePrice = 15 + Math.random() * 45;
    
    const unitPrice = parseFloat(basePrice.toFixed(2));
    const discount = parseFloat((Math.random() < 0.35 ? (Math.random() * 0.25) : 0).toFixed(2));
    const revenue = parseFloat((quantity * unitPrice * (1 - discount)).toFixed(2));
    const margin = 0.2 + Math.random() * 0.35;
    const profit = parseFloat((revenue * margin).toFixed(2));
    
    const regionName = regionKeys[Math.floor(Math.random() * regionKeys.length)];
    const regObj = regions[regionName];
    const stateIdx = Math.floor(Math.random() * regObj.states.length);
    const state = regObj.states[stateIdx];
    const city = regObj.cities[stateIdx];
    const paymentMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];

    stmt.run(orderId, orderDate, customer, product, category, quantity, unitPrice, revenue, profit, discount, state, city, regionName, paymentMethod);
  }

  stmt.finalize();
  db.run('COMMIT', () => {
    console.log('Dataset transaction committed successfully!');
  });
});
db.close();
