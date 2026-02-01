// src/data/mockData.js
export const userData = {
  name: "chandan kr .M S/O vishvanath mukhiya",

    category: "High Consumer Category - Active",
    meterNo: "76759416",
    status: "Smart Meter Enabled",
    photo: "" 
  };
  
  export const monthlyUsage = [4200, 3900, 4500, 5200, 5800, 6100, 5600, 4800, 4300, 3900, 3600, 4000];

  //2nd 
  export const waterUsageStats = {
    totalUsage: "59,200 L",
    avgDaily: "4,933 L",
    totalCost: "₹5,920.00",
    trend: "+4.7%",
  };
  
  export const dailyUsage = [3200, 2800, 3500, 4200, 4600, 4100, 3800];
  /// 
  export const billingInfo = {
    currentDue: "₹0.00",
    lastPayment: "₹450.00",
    avgMonthly: "₹450.00",
  };
  
  export const paymentHistory = [
    { id: "TXN-001", date: "12 Jan 2025", amount: "₹450.00", status: "Paid" },
    { id: "TXN-002", date: "12 Dec 2024", amount: "₹420.00", status: "Paid" },
    { id: "TXN-003", date: "12 Nov 2024", amount: "₹480.00", status: "Paid" },
  ];
  // profile data
  export const profileData = {
    name: "chandan kr .M S/O vishvanath mukhiya",
    meterId: "76759416",
    consumerId: "A089234",
    mobile: "+91 8527307240",
    address: "Sector 63, noida",
  };
  // report issues data
  export const issueCategories = [
    "Meter Fault",
    "Billing Discrepancy",
    "Water Leakage",
    "Low Pressure",
  ];
  
  export const recentTickets = [
    { id: "TKT-9921", issue: "Bill Discrepancy", status: "Resolved" },
    { id: "TKT-9840", issue: "Meter Display Error", status: "Closed" },
    { id: "TKT-9320", issue: "Meter Display Error", status: "Closed" },
  ];
  
  // 1 feb
  export const meterLocation = {
  area: "Sector 12",
  city: "New Delhi",
  coordinates: "28.6139° N, 77.2090° E",
};

export const waterQuality = {
  ph: 7.2,
  turbidity: "Low",
  tds: "180 ppm",
};


// new data related to usages chart
// Weekly usage (Mon–Sun)
export const weeklyUsage = [
  { day: "Mon", value: 3200 },
  { day: "Tue", value: 2800 },
  { day: "Wed", value: 3500 },
  { day: "Thu", value: 4200 },
  { day: "Fri", value: 4600 },
  { day: "Sat", value: 4100 },
  { day: "Sun", value: 3800 },
];

// Monthly usage (Jan–Dec)
export const monthlyUsageChart = [
  { label: "Jan", value: 4200 },
  { label: "Feb", value: 3900 },
  { label: "Mar", value: 4500 },
  { label: "Apr", value: 5200 },
  { label: "May", value: 5800 },
  { label: "Jun", value: 6100 },
  { label: "Jul", value: 5600 },
  { label: "Aug", value: 4800 },
  { label: "Sep", value: 4300 },
  { label: "Oct", value: 3900 },
  { label: "Nov", value: 3600 },
  { label: "Dec", value: 4000 },
];


