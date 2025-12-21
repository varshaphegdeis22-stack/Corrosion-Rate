# Running Corrosion Insight on Windows - Complete Setup Guide

Follow these step-by-step instructions to run the Corrosion Insight application on your Windows system.

## Prerequisites

You'll need to install the following before starting:

1. **Node.js & npm** - Download from https://nodejs.org/
   - Choose the LTS (Long Term Support) version
   - This includes npm (Node Package Manager) automatically

2. **PostgreSQL** - Download from https://www.postgresql.org/download/windows/
   - Choose the latest stable version
   - Remember the password you set during installation for the `postgres` user
   - Keep the default port (5432)

## Step-by-Step Instructions

### Step 1: Extract the ZIP File

1. Download the project ZIP file
2. Right-click on the ZIP file
3. Select "Extract All..."
4. Choose a location (e.g., `C:\Users\YourUsername\Documents\corrosion-insight`)
5. Click "Extract"

### Step 2: Open Command Prompt in Project Directory

1. Open File Explorer
2. Navigate to your extracted project folder
3. Click on the address bar and type `cmd` then press Enter
   - This opens Command Prompt in the current directory
4. You should see something like: `C:\Users\YourUsername\Documents\corrosion-insight>`

### Step 3: Install Node.js Dependencies

In Command Prompt, type:

```cmd
npm install
```

Wait for all packages to download and install. This may take 2-5 minutes.

### Step 4: Create Database

1. Open a **new** Command Prompt window (keep the first one open)
2. Connect to PostgreSQL by typing:

```cmd
psql -U postgres
```

3. When prompted, enter the password you created during PostgreSQL installation
4. You should see: `postgres=#`
5. Copy and paste this command to create the database:

```sql
CREATE DATABASE corrosion_insight;
```

6. Press Enter, you should see: `CREATE DATABASE`
7. Type `\q` and press Enter to exit

### Step 5: Set Up Environment Variables

1. Go back to your first Command Prompt window (in the project directory)
2. Create a `.env` file by typing:

```cmd
echo. > .env
```

3. Open the `.env` file with Notepad by typing:

```cmd
notepad .env
```

4. Paste this content (modify if your PostgreSQL password is different):

```
DATABASE_URL=postgresql://postgres:password@localhost:5432/corrosion_insight
SESSION_SECRET=your-secret-key-change-this-to-random-text
NODE_ENV=development
```

**Important:** Replace `password` with the actual PostgreSQL password you set during installation.

5. Save the file (Ctrl+S) and close Notepad

### Step 6: Initialize the Database Schema

In Command Prompt (in the project directory), type:

```cmd
npm run db:push
```

This will create all the necessary database tables.

### Step 7: Start the Application

In Command Prompt (in the project directory), type:

```cmd
npm run dev
```

You should see output like:
```
> rest-express@1.0.0 dev
> NODE_ENV=development tsx server/index.ts
2:32:43 PM [express] serving on port 5000
```

### Step 8: Access the Application

1. Open your web browser (Chrome, Edge, Firefox, etc.)
2. Go to: `http://localhost:5000`
3. The Corrosion Insight dashboard should load!

## Troubleshooting

### "npm is not recognized"
- Node.js may not be installed correctly
- Restart Command Prompt after installing Node.js
- Verify installation: type `node --version`

### "psql is not recognized"
- PostgreSQL may not be installed correctly
- Add PostgreSQL to your system PATH:
  1. Open System Environment Variables (search in Windows)
  2. Click "Environment Variables"
  3. Under "System variables", find "Path"
  4. Click "Edit" and add: `C:\Program Files\PostgreSQL\16\bin`
  5. Click OK and restart Command Prompt

### "Connection refused" error
- Verify PostgreSQL is running:
  1. Press Win+R
  2. Type `services.msc`
  3. Look for "postgresql-x64-16" (or your version)
  4. Right-click and select "Start" if it's not running

### Port 5000 already in use
- The application tried to use port 5000 but another app is using it
- Close the app using port 5000, or:
  1. Type this in Command Prompt to find the process:
     ```cmd
     netstat -ano | findstr :5000
     ```
  2. Then kill the process (replace XXXX with the PID):
     ```cmd
     taskkill /PID XXXX /F
     ```

### Database errors
- Verify your DATABASE_URL in `.env` is correct
- Test PostgreSQL connection:
  ```cmd
  psql -U postgres -d corrosion_insight
  ```
- If it connects, type `\q` to exit

## Useful Commands

**Stop the application:**
- Press `Ctrl+C` in Command Prompt

**Restart the application:**
- Press `Ctrl+C` then run `npm run dev` again

**View database contents:**
```cmd
psql -U postgres -d corrosion_insight
```

Then query data:
```sql
SELECT * FROM corrosion_calculations;
```

Type `\q` to exit.

## Project Structure

```
corrosion-insight/
├── client/              # React frontend
│   └── src/
│       ├── pages/       # Dashboard, Learn, History pages
│       └── components/  # UI components
├── server/              # Express backend
│   ├── storage.ts       # Database logic
│   ├── routes.ts        # API endpoints
│   └── index.ts         # Server entry point
├── shared/              # Shared types and schemas
│   └── schema.ts        # Data models
└── package.json         # Dependencies
```

## API Endpoints

Once running, you can test the API:

**Create a calculation:**
```
POST http://localhost:5000/api/corrosion
Content-Type: application/json

{
  "material": "Stainless Steel (316)",
  "environment": "Marine",
  "coating": "Epoxy",
  "temperature": 25
}
```

**Get all calculations:**
```
GET http://localhost:5000/api/corrosion
```

## Need Help?

1. Check that all prerequisites are installed
2. Verify PostgreSQL is running
3. Check the `.env` file has correct database URL
4. Look for error messages in Command Prompt
5. Ensure port 5000 is available

Enjoy using Corrosion Insight!
