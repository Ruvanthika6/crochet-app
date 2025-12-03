# 🚀 Easy MySQL Setup with XAMPP

## Option A: XAMPP Installation (Recommended for Development)

### Step 1: Download XAMPP
- Download from: https://www.apachefriends.org/download.html
- Install XAMPP (includes MySQL, Apache, PHP)

### Step 2: Start MySQL Service
1. Open XAMPP Control Panel
2. Click "Start" next to MySQL
3. MySQL will run on port 3306

### Step 3: Update .env file
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=crochet_shop
DB_PORT=3306
```

### Step 4: Test Connection
```bash
cd backend
node test-mysql.js
```

### Step 5: Initialize Database
```bash
npm run init-db
```

---

## Option B: MySQL Workbench/Server Installation

### Step 1: Download MySQL
- Download from: https://dev.mysql.com/downloads/mysql/
- During installation, set root password to: password123

### Step 2: Update .env
```
DB_PASSWORD=password123
```

### Step 3: Start MySQL Service
- Windows: Services → MySQL → Start
- Or use MySQL Workbench

---

## Option C: Use SQLite (No Installation Required)

### Step 1: Install SQLite
```bash
cd backend
npm install sqlite3
```

### Step 2: I'll modify the code to use SQLite instead

---

## Option D: Use Online MySQL (Free)

### Step 1: Create Free MySQL Database
- FreeSQLDatabase.com
- db4free.net
- Or Railway.app

### Step 2: Update .env with provided credentials

---

## Quick Test Commands:

```bash
# Test MySQL connection
cd backend
node test-mysql.js

# If successful, initialize database
npm run init-db

# Start full server with MySQL
npm start
```

Which option would you prefer?
1. XAMPP (easiest)
2. SQLite (no setup required) 
3. Official MySQL Server
4. I'll help with a specific option