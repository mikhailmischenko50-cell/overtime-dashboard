export const locations = [
  'Cary, NC - Evans Rd',
  'Durham, NC - Main St',
  'Raleigh, NC - Oak Ave',
]

export const buildings = ['All Buildings', 'Building A', 'Building B', 'Building C']

export const quickFilters = [
  'This Week',
  'Last Week',
  'This Month',
  'Last Month',
  'This Year',
  'Last Year',
]

export const kpiData = {
  totalOvertimeHours: {
    value: 1250,
    change: -15,
    vsLabel: 'vs Last Period',
    arrowUp: true,
    positiveIsGood: false,
  },
  otCostImpact: {
    value: 45200,
    change: -5,
    vsLabel: 'vs Budget',
    arrowUp: false,
    positiveIsGood: false,
  },
  otPercentage: {
    value: 7.2,
    change: -5,
    vsLabel: 'vs Budget',
    arrowUp: false,
    positiveIsGood: false,
  },
}

export const costCenterData = [
  { name: 'Production', hours: 380 },
  { name: 'Engineering', hours: 220 },
  { name: 'Sales', hours: 310 },
  { name: 'Returns', hours: 190 },
  { name: 'Customer\nService', hours: 95 },
  { name: 'Onsite', hours: 55 },
]

// Value 1-5 scale: 1=low (green), 3=medium (yellow), 5=high (red)
export const dayShiftData = [
  {
    shift: 'Shift 1',
    Sun: 3, Mon: 4, Tue: 3, Wed: 5, Thu: 3, Fri: 5, Sat: 2,
  },
  {
    shift: 'Shift 2',
    Sun: 3, Mon: 2, Tue: 2, Wed: 3, Thu: 2, Fri: 1, Sat: 3,
  },
  {
    shift: 'Shift 3',
    Sun: 5, Mon: 2, Tue: 3, Wed: 2, Thu: 2, Fri: 3, Sat: 3,
  },
]

export const reasonCodesData = [
  { name: 'Turnover', value: 18575, color: '#4472C4' },
  { name: 'Disaway', value: 14200, color: '#ED7D31' },
  { name: 'Training (Disaway)', value: 12425, color: '#A9D18E' },
]

export const topEarners = [
  {
    id: '810643',
    firstName: 'Duque',
    lastName: 'Moncada',
    costCenter: 'Finishing - Overwraps',
    jobTitle: 'Overwrap Associate',
    avgHoursCurrent: 32.32,
    avgHoursPrior: 32.54,
  },
  {
    id: '467640',
    firstName: 'Matthew',
    lastName: 'Randolph',
    costCenter: 'Finishing - Overwraps',
    jobTitle: 'Overwrap Associate',
    avgHoursCurrent: 30.5,
    avgHoursPrior: 30.85,
  },
  {
    id: '348752',
    firstName: 'Doris',
    lastName: 'Lobo Mature',
    costCenter: 'Finishing - Overwraps',
    jobTitle: 'Overwrap Associate',
    avgHoursCurrent: 30.31,
    avgHoursPrior: 30.53,
  },
  {
    id: '934897',
    firstName: 'Juana',
    lastName: 'Mejia Padilla',
    costCenter: 'Finishing - Overwraps',
    jobTitle: 'Feeder',
    avgHoursCurrent: 30.3,
    avgHoursPrior: 30.52,
  },
  {
    id: '747726',
    firstName: 'Melissa',
    lastName: 'Garcia',
    costCenter: 'Finishing - Overwraps',
    jobTitle: 'Overwrap Associate',
    avgHoursCurrent: 29.43,
    avgHoursPrior: 29.72,
  },
  {
    id: '553742',
    firstName: 'Eunice',
    lastName: 'Balli Fonseca',
    costCenter: 'Finishing - Overwraps',
    jobTitle: 'Overwrap Associate',
    avgHoursCurrent: 29.32,
    avgHoursPrior: 29.54,
  },
  {
    id: '246867',
    firstName: 'Leider',
    lastName: 'Garcia Rosales',
    costCenter: 'Finishing - Overwraps',
    jobTitle: 'Overwrap Associate',
    avgHoursCurrent: 29.22,
    avgHoursPrior: 29.38,
  },
  {
    id: '535428',
    firstName: 'Osvaldo',
    lastName: 'Espinosa',
    costCenter: 'Finishing - Overwraps',
    jobTitle: 'Overwrap Associate',
    avgHoursCurrent: 28.59,
    avgHoursPrior: 29.0,
  },
  {
    id: '234561',
    firstName: 'Carlos',
    lastName: 'Martinez',
    costCenter: 'Production',
    jobTitle: 'Line Operator',
    avgHoursCurrent: 28.45,
    avgHoursPrior: 28.7,
  },
  {
    id: '198432',
    firstName: 'Rosa',
    lastName: 'Hernandez',
    costCenter: 'Production',
    jobTitle: 'Line Operator',
    avgHoursCurrent: 27.8,
    avgHoursPrior: 28.1,
  },
]
