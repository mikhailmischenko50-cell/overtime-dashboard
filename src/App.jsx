import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import KpiCard from './components/KpiCard'
import OtByCostCenter from './components/OtByCostCenter'
import OtByDayShift from './components/OtByDayShift'
import OtReasonCodes from './components/OtReasonCodes'
import TopOtEarners from './components/TopOtEarners'
import { kpiData, locations, buildings } from './data/mockData'

export default function App() {
  const [selectedLocation, setSelectedLocation] = useState(locations[0])
  const [selectedBuilding, setSelectedBuilding] = useState(buildings[0])
  const [selectedFilter, setSelectedFilter] = useState('This Week')

  return (
    <div className="app">
      <Header
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
        selectedBuilding={selectedBuilding}
        onBuildingChange={setSelectedBuilding}
        dateRange="Feb 19 – Feb 25, 2024"
        selectedFilter={selectedFilter}
        onFilterChange={setSelectedFilter}
      />

      <main className="dashboard">
        {/* KPI Row */}
        <section className="kpi-row">
          <KpiCard
            title="Total Overtime Hours"
            formattedValue="1,250"
            value={kpiData.totalOvertimeHours.value}
            change={kpiData.totalOvertimeHours.change}
            vsLabel={kpiData.totalOvertimeHours.vsLabel}
            arrowUp={kpiData.totalOvertimeHours.arrowUp}
          />
          <KpiCard
            title="OT Cost Impact"
            formattedValue="$45,200"
            value={kpiData.otCostImpact.value}
            change={kpiData.otCostImpact.change}
            vsLabel={kpiData.otCostImpact.vsLabel}
            arrowUp={kpiData.otCostImpact.arrowUp}
          />
          <KpiCard
            title="OT Percentage"
            formattedValue="7.2%"
            value={kpiData.otPercentage.value}
            change={kpiData.otPercentage.change}
            vsLabel={kpiData.otPercentage.vsLabel}
            arrowUp={kpiData.otPercentage.arrowUp}
          />
        </section>

        {/* Main Grid */}
        <section className="main-grid">
          {/* Left Column */}
          <div className="left-col">
            <OtByCostCenter />
            <OtByDayShift />
            <OtReasonCodes />
          </div>

          {/* Right Column */}
          <div className="right-col">
            <TopOtEarners />
          </div>
        </section>
      </main>
    </div>
  )
}
