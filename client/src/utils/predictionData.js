// Utility functions to generate synthetic prediction data for charts

/**
 * Generate patient admission data with historical and predicted values
 */
export const generatePatientAdmissionData = (timeRange) => {
    const days = timeRange === '7days' ? 14 : timeRange === '30days' ? 60 : 180;
    const historicalDays = Math.floor(days / 2);
    const data = [];

    // Base values
    let baseAdmissions = 45;
    const trend = 0.3; // Increasing trend
    const seasonality = 8; // Seasonal variation

    for (let i = 0; i < days; i++) {
        const date = new Date();
        date.setDate(date.getDate() - historicalDays + i);
        const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

        // Add trend, seasonality, and random noise
        const trendValue = i * trend;
        const seasonalValue = Math.sin(i / 7) * seasonality;
        const noise = (Math.random() - 0.5) * 10;
        const value = Math.round(baseAdmissions + trendValue + seasonalValue + noise);

        const isPrediction = i >= historicalDays;

        data.push({
            date: dateStr,
            admissions: !isPrediction ? value : null,
            predicted: isPrediction ? value : null,
            isPrediction
        });
    }

    return data;
};

/**
 * Generate bed occupancy data with capacity limits
 */
export const generateBedOccupancyData = (timeRange) => {
    const days = timeRange === '7days' ? 14 : timeRange === '30days' ? 60 : 180;
    const historicalDays = Math.floor(days / 2);
    const data = [];

    let baseOccupancy = 72;
    const trend = 0.15;

    for (let i = 0; i < days; i++) {
        const date = new Date();
        date.setDate(date.getDate() - historicalDays + i);
        const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

        const trendValue = i * trend;
        const weekdayEffect = [1, 2, 3, 4, 5].includes(date.getDay()) ? 5 : -3;
        const noise = (Math.random() - 0.5) * 8;
        const occupancy = Math.min(98, Math.max(60, Math.round(baseOccupancy + trendValue + weekdayEffect + noise)));

        const isPrediction = i >= historicalDays;

        data.push({
            date: dateStr,
            occupancy,
            capacity: 100,
            isPrediction
        });
    }

    return data;
};

/**
 * Generate resource utilization data for different resource types
 */
export const generateResourceUtilizationData = (timeRange) => {
    const resources = [
        { name: 'Ventilators', base: 78 },
        { name: 'ICU Beds', base: 85 },
        { name: 'OR Rooms', base: 72 },
        { name: 'MRI Machines', base: 68 },
        { name: 'X-Ray Units', base: 82 },
        { name: 'Ambulances', base: 65 }
    ];

    return resources.map(resource => {
        const current = Math.round(resource.base + (Math.random() - 0.5) * 10);
        const predicted = Math.round(current + (Math.random() * 15) + 5); // Predicted increase

        return {
            resource: resource.name,
            current: Math.min(100, current),
            predicted: Math.min(100, predicted)
        };
    });
};

/**
 * Generate department load data for radar chart
 */
export const generateDepartmentLoadData = (timeRange) => {
    const departments = [
        { name: 'Emergency', baseCurrent: 82, basePredicted: 88 },
        { name: 'ICU', baseCurrent: 78, basePredicted: 85 },
        { name: 'Surgery', baseCurrent: 75, basePredicted: 80 },
        { name: 'Pediatrics', baseCurrent: 68, basePredicted: 72 },
        { name: 'Cardiology', baseCurrent: 72, basePredicted: 78 },
        { name: 'Orthopedics', baseCurrent: 65, basePredicted: 70 },
        { name: 'Maternity', baseCurrent: 70, basePredicted: 73 }
    ];

    return departments.map(dept => ({
        department: dept.name,
        current: Math.round(dept.baseCurrent + (Math.random() - 0.5) * 8),
        predicted: Math.round(dept.basePredicted + (Math.random() - 0.5) * 8)
    }));
};

/**
 * Generate equipment demand data with potential shortages
 */
export const generateEquipmentDemandData = (timeRange) => {
    const days = timeRange === '7days' ? 7 : timeRange === '30days' ? 15 : 30;
    const data = [];

    let baseDemand = 45;
    let baseAvailable = 50;

    for (let i = 0; i < days; i++) {
        const date = new Date();
        date.setDate(date.getDate() + i);
        const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

        // Demand increases over time with variation
        const demand = Math.round(baseDemand + i * 0.8 + (Math.random() - 0.5) * 8);

        // Available stays relatively constant with small variation
        const available = Math.round(baseAvailable + (Math.random() - 0.5) * 5);

        // Calculate shortage
        const shortage = Math.max(0, demand - available);

        data.push({
            date: dateStr,
            demand,
            available,
            shortage
        });
    }

    return data;
};

/**
 * Generate staff requirement data by role
 */
export const generateStaffRequirementData = (timeRange) => {
    const days = timeRange === '7days' ? 14 : timeRange === '30days' ? 60 : 180;
    const historicalDays = Math.floor(days / 2);
    const data = [];

    // Base staff counts
    let baseDoctors = 25;
    let baseNurses = 60;
    let baseSupport = 35;

    for (let i = 0; i < days; i++) {
        const date = new Date();
        date.setDate(date.getDate() - historicalDays + i);
        const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

        const isPrediction = i >= historicalDays;
        const growthFactor = isPrediction ? 1 + (i - historicalDays) * 0.003 : 1;

        // Add some variation
        const doctors = Math.round((baseDoctors + (Math.random() - 0.5) * 3) * growthFactor);
        const nurses = Math.round((baseNurses + (Math.random() - 0.5) * 5) * growthFactor);
        const support = Math.round((baseSupport + (Math.random() - 0.5) * 4) * growthFactor);

        data.push({
            date: dateStr,
            doctors,
            nurses,
            support,
            isPrediction
        });
    }

    return data;
};

/**
 * Generate monthly trend data for long-term predictions
 */
export const generateMonthlyTrendData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const data = [];

    let basePatients = 1200;

    months.forEach((month, index) => {
        const seasonalFactor = Math.sin(index / 12 * Math.PI * 2) * 150;
        const trend = index * 30;
        const patients = Math.round(basePatients + seasonalFactor + trend + (Math.random() - 0.5) * 100);

        data.push({
            month,
            patients,
            revenue: patients * 850 + (Math.random() - 0.5) * 50000,
            costs: patients * 620 + (Math.random() - 0.5) * 40000
        });
    });

    return data;
};
