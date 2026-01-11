# Hospital Resource Management API - Quick Test Guide

## Server Information
- **Base URL**: `http://localhost:3001`
- **Status**: Running ✅
- **Database**: MongoDB (Connected ✅)

## Quick API Tests

### 1. Health Check
```bash
curl http://localhost:3001/
```

### 2. Dashboard Statistics
```bash
curl http://localhost:3001/api/dashboard/stats
```

### 3. Beds Management

#### Get All Beds
```bash
curl http://localhost:3001/api/beds
```

#### Get Bed by ID (replace with actual ID)
```bash
curl http://localhost:3001/api/beds/YOUR_BED_ID
```

#### Create New Bed
```bash
curl -X POST http://localhost:3001/api/beds \
  -H "Content-Type: application/json" \
  -d "{\"bedNumber\":\"TEST-001\",\"department\":\"Testing\",\"ward\":\"Test Ward\",\"status\":\"Available\"}"
```

#### Update Bed
```bash
curl -X PUT http://localhost:3001/api/beds/YOUR_BED_ID \
  -H "Content-Type: application/json" \
  -d "{\"status\":\"Maintenance\"}"
```

#### Delete Bed
```bash
curl -X DELETE http://localhost:3001/api/beds/YOUR_BED_ID
```

### 4. Equipment Management

#### Get All Equipment
```bash
curl http://localhost:3001/api/equipment
```

#### Create New Equipment
```bash
curl -X POST http://localhost:3001/api/equipment \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test Equipment\",\"type\":\"Testing\",\"serialNumber\":\"TEST-001\",\"department\":\"Testing\",\"status\":\"Available\"}"
```

### 5. Staff Management

#### Get All Staff
```bash
curl http://localhost:3001/api/staff
```

#### Create New Staff
```bash
curl -X POST http://localhost:3001/api/staff \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test Staff\",\"role\":\"Nurse\",\"department\":\"Testing\",\"shift\":\"Morning\",\"contactNumber\":\"+1-555-9999\",\"email\":\"test@hospital.com\",\"status\":\"Available\"}"
```

### 6. Patient Management

#### Get All Patients
```bash
curl http://localhost:3001/api/patients
```

#### Create New Patient
```bash
curl -X POST http://localhost:3001/api/patients \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test Patient\",\"age\":30,\"gender\":\"Male\",\"contactNumber\":\"+1-555-8888\",\"assignedDoctor\":\"Dr. Test\",\"diagnosis\":\"Test Diagnosis\"}"
```

## PowerShell Commands (Windows)

### Get Dashboard Stats
```powershell
Invoke-RestMethod -Uri http://localhost:3001/api/dashboard/stats | ConvertTo-Json -Depth 3
```

### Get All Beds
```powershell
Invoke-RestMethod -Uri http://localhost:3001/api/beds | ConvertTo-Json -Depth 3
```

### Create New Bed
```powershell
$body = @{
    bedNumber = "PS-001"
    department = "PowerShell"
    ward = "Test Ward"
    status = "Available"
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:3001/api/beds -Method Post -Body $body -ContentType "application/json"
```

## Expected Responses

### Success Response (GET)
```json
[
  {
    "_id": "...",
    "bedNumber": "ICU-101",
    "department": "ICU",
    "ward": "Intensive Care",
    "status": "Available",
    "patientId": null,
    "createdAt": "...",
    "updatedAt": "..."
  }
]
```

### Success Response (POST)
```json
{
  "_id": "...",
  "bedNumber": "TEST-001",
  "department": "Testing",
  "ward": "Test Ward",
  "status": "Available",
  "createdAt": "...",
  "updatedAt": "..."
}
```

### Error Response (Validation)
```json
{
  "error": "Validation failed",
  "message": "bedNumber, department, and ward are required fields"
}
```

### Error Response (Not Found)
```json
{
  "error": "Bed not found"
}
```

## Dashboard Stats Response Structure
```json
{
  "beds": {
    "total": 11,
    "available": 7,
    "occupied": 3,
    "maintenance": 1,
    "occupancyRate": "27.3"
  },
  "equipment": {
    "total": 8,
    "available": 4,
    "inUse": 2,
    "maintenance": 2
  },
  "staff": {
    "total": 8,
    "available": 2,
    "onDuty": 6
  },
  "patients": {
    "total": 5,
    "admitted": 3,
    "discharged": 2
  },
  "recentAdmissions": [...]
}
```

## Testing Validation

### Test Missing Required Fields
```bash
curl -X POST http://localhost:3001/api/beds \
  -H "Content-Type: application/json" \
  -d "{\"bedNumber\":\"TEST-001\"}"
```
Expected: 400 Bad Request with validation error

### Test Invalid Email
```bash
curl -X POST http://localhost:3001/api/staff \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test\",\"role\":\"Nurse\",\"department\":\"Test\",\"shift\":\"Morning\",\"contactNumber\":\"+1-555-0000\",\"email\":\"invalid-email\"}"
```
Expected: 400 Bad Request with email validation error

### Test Invalid Age
```bash
curl -X POST http://localhost:3001/api/patients \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test\",\"age\":200,\"gender\":\"Male\",\"contactNumber\":\"+1-555-0000\",\"assignedDoctor\":\"Dr. Test\"}"
```
Expected: 400 Bad Request with age validation error

## Notes
- Replace `YOUR_BED_ID` with actual MongoDB ObjectId from GET requests
- All POST/PUT requests require `Content-Type: application/json` header
- Validation is enforced on all POST endpoints
- Bed status updates automatically when patients are assigned/discharged
