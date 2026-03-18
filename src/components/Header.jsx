import { useState } from 'react'
import { locations, buildings, quickFilters } from '../data/mockData'
import './Header.css'

export default function Header({ selectedLocation, onLocationChange, selectedBuilding, onBuildingChange, dateRange, selectedFilter, onFilterChange }) {
  const [filterOpen, setFilterOpen] = useState(false)

  return (
    <div className="header">
      <div className="header-left">
        <select
          className="header-select"
          value={selectedLocation}
          onChange={(e) => onLocationChange(e.target.value)}
        >
          {locations.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>

        <select
          className="header-select"
          value={selectedBuilding}
          onChange={(e) => onBuildingChange(e.target.value)}
        >
          {buildings.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      <div className="header-right">
        <span className="date-range">{dateRange}</span>

        <div className="quick-filter-wrapper">
          <button
            className="quick-filter-btn"
            onClick={() => setFilterOpen((o) => !o)}
          >
            {selectedFilter || 'Quick filter'}
            <span className="chevron">▾</span>
          </button>
          {filterOpen && (
            <ul className="quick-filter-dropdown">
              {quickFilters.map((f) => (
                <li
                  key={f}
                  className={`quick-filter-item ${selectedFilter === f ? 'active' : ''}`}
                  onClick={() => {
                    onFilterChange(f)
                    setFilterOpen(false)
                  }}
                >
                  {f}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
