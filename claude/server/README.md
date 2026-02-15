# EcoSense Backend API

Backend API for the EcoSense smart waste monitoring system. Built with Express.js and Firebase.

## 🌟 Features

- **Bin Management**: CRUD operations for waste bins
- **Photo Uploads**: Handle citizen-reported bin photos with Firebase Storage
- **Alerts System**: Notifications for bin status changes
- **Real-time Data**: Firebase Firestore for instant updates
- **Sample Data**: Automatic fallback to demo data when database is empty

## 📁 Project Structure

```
ecosense-backend/
├── config/
│   └── firebase.js          # Firebase configuration
├── routes/
│   ├── binRoutes.js         # Bin endpoints
│   └── alertRoutes.js       # Alert endpoints
├── scripts/
│   └── seedDatabase.js      # Database seeding script
├── server.js                # Main server file
├── package.json
├── .env.example             # Environment variables template
└── .gitignore
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- Firebase project with Firestore and Storage enabled
- Firebase service account key

### Installation

1. **Clone and install dependencies**
   ```bash
   cd ecosense-backend
   npm install
   ```

2. **Set up Firebase credentials**

   **Option A: Service Account File (Recommended)**
   - Go to [Firebase Console](https://console.firebase.google.com)
   - Select your project
   - Go to Project Settings → Service Accounts
   - Click "Generate New Private Key"
   - Save the file as `serviceAccountKey.json` in the backend root folder

   **Option B: Environment Variables**
   - Copy `.env.example` to `.env`
   - Fill in your Firebase credentials:
     ```env
     PORT=5000
     FIREBASE_PROJECT_ID=your-project-id
     FIREBASE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
     FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
     FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
     ```

3. **Seed the database with sample data**
   ```bash
   npm run seed
   ```

4. **Start the server**
   ```bash
   npm run dev
   ```

   The server will start at `http://localhost:5000`

## 📡 API Endpoints

### Bins

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/bins/status` | Get all bins with status |
| GET | `/bins/:id` | Get specific bin by ID |
| POST | `/bins` | Create new bin |
| PUT | `/bins/:id` | Update bin status |
| DELETE | `/bins/:id` | Delete bin |
| POST | `/bins/upload` | Upload bin photo + create report |

### Alerts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/alerts` | Get all alerts |
| GET | `/alerts/active` | Get unresolved alerts only |
| POST | `/alerts` | Create new alert |
| PUT | `/alerts/:id/resolve` | Mark alert as resolved |
| DELETE | `/alerts/:id` | Delete alert |

### System

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API info and available endpoints |
| GET | `/health` | Health check |

## 📋 Request/Response Examples

### Get Bin Status
```bash
GET http://localhost:5000/bins/status
```

**Response:**
```json
[
  {
    "id": "bin123",
    "location": "Market Street",
    "status": "Full",
    "statusColor": "red",
    "latitude": -1.9441,
    "longitude": 30.0619,
    "capacity": 100,
    "currentLevel": 95,
    "lastUpdated": "2026-01-30T12:00:00Z"
  }
]
```

### Create New Bin
```bash
POST http://localhost:5000/bins
Content-Type: application/json

{
  "location": "New Location",
  "status": "OK",
  "statusColor": "green",
  "latitude": -1.9500,
  "longitude": 30.0600
}
```

### Upload Photo
```bash
POST http://localhost:5000/bins/upload
Content-Type: multipart/form-data

photo: [binary file]
location: "Market Street"
binId: "bin123"
notes: "Bin overflowing"
```

**Response:**
```json
{
  "message": "Photo uploaded successfully",
  "reportId": "report456",
  "photoUrl": "https://storage.googleapis.com/...",
  "timestamp": "2026-01-30T12:00:00Z"
}
```

### Create Alert
```bash
POST http://localhost:5000/alerts
Content-Type: application/json

{
  "message": "🚨 Bin Full — Pickup Scheduled",
  "color": "red",
  "location": "Market Street",
  "binId": "bin123"
}
```

## 🔧 Development

### Run in development mode (with auto-reload)
```bash
npm run dev
```

### Run in production mode
```bash
npm start
```

### Seed database with sample data
```bash
npm run seed
```

## 🐛 Troubleshooting

### Firebase Initialization Error

**Problem:** `Service account object must contain a string "project_id" property`

**Solutions:**
1. Make sure `serviceAccountKey.json` exists in the backend root folder
2. OR ensure all Firebase environment variables are set in `.env`
3. Check that the private key in `.env` has `\n` correctly escaped

### CORS Error

**Problem:** Frontend can't connect to backend

**Solution:** Make sure CORS is configured correctly in `server.js`:
```javascript
app.use(cors({
  origin: 'http://localhost:5173', // Your frontend URL
  credentials: true
}));
```

### Port Already in Use

**Problem:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:** Change the port in `.env`:
```env
PORT=5001
```

Or kill the process using port 5000:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

## 📦 Dependencies

- **express**: Web framework
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **firebase-admin**: Firebase backend SDK
- **multer**: File upload handling
- **nodemon**: Development auto-reload (dev dependency)

## 🔐 Security Notes

- Never commit `serviceAccountKey.json` to version control
- Never commit `.env` file with real credentials
- Use environment variables in production
- Enable Firebase Storage security rules
- Implement authentication for production use

## 📝 License

MIT

## 👥 Team

EcoSense Development Team

---

**Need help?** Check the error messages in the console - they provide specific guidance for common issues.