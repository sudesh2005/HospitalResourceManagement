# 📊 Predictive Analytics Module - Documentation

## Overview

The **Predictive Analytics Module** is a comprehensive forecasting system for the Hospital Resource Management System. It provides AI-powered predictions for patient admissions, bed occupancy, resource utilization, department workload, equipment demand, and staff requirements.

---

## ✨ Features

### 1. **Patient Admission Forecast**
- **Chart Type**: Area Chart
- **Data Points**: Historical and predicted patient admissions
- **Time Ranges**: 7 days, 30 days, 90 days
- **Insights**:
  - Expected peak admissions
  - Growth rate percentage
  - Average daily admissions
- **Visual Elements**:
  - Blue area for historical data
  - Purple dashed line for predictions
  - Reference line marking forecast start
  - Interactive tooltips with detailed information

### 2. **Bed Occupancy Forecast**
- **Chart Type**: Area Chart with Reference Lines
- **Data Points**: Bed occupancy percentage over time
- **Key Features**:
  - 90% critical occupancy warning line
  - Capacity limit visualization
  - High occupancy alerts in tooltips
- **Insights**:
  - Peak occupancy percentage
  - Average occupancy rate
  - Number of critical days (>90% occupancy)

### 3. **Resource Utilization Analysis**
- **Chart Type**: Grouped Bar Chart
- **Resources Tracked**:
  - Ventilators
  - ICU Beds
  - Operating Rooms
  - MRI Machines
  - X-Ray Units
  - Ambulances
- **Color Coding**:
  - 🔴 Red (≥90%): Critical utilization
  - 🟡 Orange (≥75%): High utilization
  - 🟢 Green (≥50%): Normal utilization
  - 🔵 Blue (<50%): Low utilization
- **Insights**:
  - Average current utilization
  - Average predicted utilization
  - Number of high-demand resources

### 4. **Department Load Analysis**
- **Chart Type**: Radar Chart
- **Departments Monitored**:
  - Emergency
  - ICU
  - Surgery
  - Pediatrics
  - Cardiology
  - Orthopedics
  - Maternity
- **Features**:
  - 360° view of department workload
  - Current vs. predicted load comparison
  - Change percentage indicators
- **Visual Elements**:
  - Blue filled area for current load
  - Purple dashed area for predicted load
  - Individual department cards with trend indicators

### 5. **Equipment Demand Forecast**
- **Chart Type**: Composed Chart (Bars + Line)
- **Data Visualization**:
  - Teal bars: Equipment demand
  - Blue line: Available equipment
  - Orange bars: Predicted shortages
- **Alerts**:
  - Automatic shortage detection
  - Warning banner when shortages predicted
- **Insights**:
  - Peak demand units
  - Average available equipment
  - Total predicted shortage

### 6. **Staff Requirement Forecast**
- **Chart Type**: Stacked Area Chart
- **Staff Categories**:
  - 👨‍⚕️ Doctors (Blue)
  - 👩‍⚕️ Nurses (Green)
  - 👥 Support Staff (Purple)
- **Features**:
  - Cumulative staffing visualization
  - Individual role breakdowns
  - Total staff requirement calculation
  - Percentage increase from current staffing
- **Insights**:
  - Required doctors, nurses, and support staff
  - Total staff requirement
  - Growth percentage

---

## 🎨 Design Features

### Interactive Elements
- **Hover Effects**: All cards and charts have smooth hover transitions
- **Tooltips**: Rich, context-aware tooltips with detailed information
- **Animations**: Framer Motion animations for smooth page transitions
- **Responsive Design**: Fully responsive grid layout

### Color Scheme
- **Primary**: Blue gradient (#3b82f6 to #2563eb)
- **Secondary**: Purple gradient (#a855f7 to #9333ea)
- **Success**: Green (#10b981)
- **Warning**: Orange (#f97316)
- **Danger**: Red (#ef4444)

### Visual Hierarchy
1. **Header Section**: Title, description, and time range selector
2. **Alert Banner**: Important prediction notices
3. **Stats Grid**: 4 key prediction metrics
4. **Charts Grid**: 6 detailed prediction charts

---

## 📈 Data Generation

### Synthetic Data Patterns

All prediction data is generated using realistic patterns:

#### 1. **Trend Component**
- Linear growth over time
- Configurable growth rate
- Simulates increasing demand

#### 2. **Seasonality Component**
- Sine wave patterns for weekly/monthly cycles
- Weekend vs. weekday variations
- Seasonal healthcare demand patterns

#### 3. **Random Noise**
- Realistic data variation
- Prevents perfectly smooth predictions
- Simulates real-world unpredictability

#### 4. **Prediction Logic**
- Historical data: First half of time range
- Predicted data: Second half of time range
- Smooth transition between historical and predicted

### Data Functions

Located in: `src/utils/predictionData.js`

```javascript
// Available data generation functions:
- generatePatientAdmissionData(timeRange)
- generateBedOccupancyData(timeRange)
- generateResourceUtilizationData(timeRange)
- generateDepartmentLoadData(timeRange)
- generateEquipmentDemandData(timeRange)
- generateStaffRequirementData(timeRange)
- generateMonthlyTrendData()
```

---

## 🛠️ Technical Implementation

### Technology Stack
- **React**: Component framework
- **Recharts**: Chart library
- **Framer Motion**: Animations
- **Lucide React**: Icons
- **Tailwind CSS**: Styling

### Component Structure

```
src/
├── pages/
│   └── PredictionsPage.jsx          # Main page component
├── components/
│   └── predictions/
│       ├── PatientAdmissionChart.jsx
│       ├── BedOccupancyChart.jsx
│       ├── ResourceUtilizationChart.jsx
│       ├── DepartmentLoadChart.jsx
│       ├── EquipmentDemandChart.jsx
│       └── StaffRequirementChart.jsx
└── utils/
    └── predictionData.js             # Data generation utilities
```

### Chart Components

Each chart component follows this structure:
1. **Props**: Receives `timeRange` prop
2. **Data Generation**: Calls appropriate data function
3. **Custom Tooltip**: Rich tooltip with context
4. **Chart Rendering**: Recharts component
5. **Insights Section**: Key metrics display

---

## 🚀 Usage

### Accessing the Module

1. **Login** to the Hospital Resource Management System
2. **Navigate** to "Predictions" in the sidebar
3. **Select** time range (7, 30, or 90 days)
4. **Interact** with charts by hovering for details

### User Roles with Access
- ✅ **ADMIN**: Full access
- ✅ **DOCTOR**: Full access
- ✅ **STAFF**: Full access
- ❌ **NURSE**: No access (can be modified in MainLayout.jsx)

### Time Range Selection

- **7 Days**: Short-term predictions, 14 data points
- **30 Days**: Medium-term predictions, 60 data points
- **90 Days**: Long-term predictions, 180 data points

---

## 📊 Chart Interactions

### Hover Interactions
- **Tooltips**: Display detailed information on hover
- **Highlights**: Active data points are highlighted
- **Cross-hair**: Some charts show cross-hair guides

### Visual Feedback
- **Color Changes**: Bars/areas change on hover
- **Scale Effects**: Cards scale up on hover
- **Shadow Effects**: Enhanced shadows on interaction

---

## 🎯 Key Metrics Explained

### 1. Predicted Patient Increase
- Percentage increase in patient admissions
- Calculated over selected time range
- Trend indicator (increasing/stable)

### 2. Expected Bed Occupancy
- Peak bed occupancy percentage
- Critical if >90%
- Helps plan capacity

### 3. Resource Utilization
- Average utilization across all resources
- Forecast for planning
- Identifies bottlenecks

### 4. Staff Requirement
- Additional staff needed
- Broken down by role
- Helps with hiring decisions

---

## 🔮 Future Enhancements

### Potential Additions
1. **Machine Learning Integration**: Real ML models instead of synthetic data
2. **Historical Data API**: Connect to actual hospital database
3. **Export Functionality**: Download charts as images/PDFs
4. **Custom Date Ranges**: User-defined date selection
5. **Alert System**: Automated alerts for critical predictions
6. **Comparison Mode**: Compare multiple time periods
7. **Department Filtering**: Filter predictions by department
8. **Confidence Intervals**: Show prediction uncertainty
9. **What-If Scenarios**: Simulate different scenarios
10. **Mobile Optimization**: Enhanced mobile experience

### API Integration Points

When connecting to real backend:

```javascript
// Example API endpoints
GET /api/predictions/patients?range=30days
GET /api/predictions/beds?range=30days
GET /api/predictions/resources?range=30days
GET /api/predictions/departments?range=30days
GET /api/predictions/equipment?range=30days
GET /api/predictions/staff?range=30days
```

---

## 🎨 Customization Guide

### Changing Colors

Edit the chart components to modify colors:

```javascript
// In any chart component
<Area
  stroke="#your-color"
  fill="url(#yourGradient)"
/>
```

### Adjusting Time Ranges

Modify in `PredictionsPage.jsx`:

```javascript
const [timeRange, setTimeRange] = useState('30days');

// Add new ranges:
{ value: '180days', label: '6 Months' }
```

### Adding New Charts

1. Create new component in `components/predictions/`
2. Create data generation function in `utils/predictionData.js`
3. Import and add to `PredictionsPage.jsx`

---

## 📝 Notes

- **Synthetic Data**: All data is currently generated synthetically
- **No Backend Required**: Module works standalone
- **Performance**: Optimized for smooth interactions
- **Accessibility**: Keyboard navigation supported
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)

---

## 🏆 Summary

The Predictive Analytics Module provides a comprehensive, interactive, and visually stunning forecasting system for hospital resource management. With 6 different chart types, rich interactions, and realistic synthetic data, it demonstrates the power of data visualization in healthcare decision-making.

**Status**: ✅ Complete and Ready to Use  
**Integration**: ✅ Fully integrated with HRMS  
**Documentation**: ✅ Comprehensive  
**User Experience**: ✅ Premium and Interactive
