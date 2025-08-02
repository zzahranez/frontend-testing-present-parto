
import React from "react"
import Select from "react-select"

const getYearOptions = () => {
  const currentYear = new Date().getFullYear()
  const startYear = 2000
  const years = []

  for (let y = currentYear; y >= startYear; y--) {
    years.push({ value: y.toString(), label: y.toString() })
  }

  return [{ value: "", label: "-- Pilih Tahun --" }, ...years]
}

interface SelectYearProps {
  value: { value: string; label: string } | null
  onChange: (selectedOption: { value: string; label: string } | null) => void
}

const SelectYear: React.FC<SelectYearProps> = ({ value, onChange }) => {
  return (
    <Select
      options={getYearOptions()}
      value={value}
      onChange={onChange}
      placeholder="Pilih Tahun"
      styles={{
        control: (base) => ({
          ...base,
          backgroundColor: "#1e293b",
          color: "#e2e8f0",
          borderColor: "#94a3b8",
        }),
        singleValue: (base) => ({
          ...base,
          color: "#e2e8f0",
        }),
        menu: (base) => ({
          ...base,
          backgroundColor: "#1e293b",
          color: "#e2e8f0",
        }),
        option: (base, state) => ({
          ...base,
          backgroundColor: state.isFocused ? "#334155" : "#1e293b",
          color: "#e2e8f0",
          cursor: "pointer",
        }),
      }}
    />
  )
}

export default SelectYear
