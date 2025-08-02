

import Select from "react-select"


const monthOptions = [
    { value: "", label: "-- Pilih Bulan --" },
    { value: "1", label: "Januari" },
    { value: "2", label: "Februari" },
    { value: "3", label: "Maret" },
    { value: "4", label: "April" },
    { value: "5", label: "Mei" },
    { value: "6", label: "Juni" },
    { value: "7", label: "Juli" },
    { value: "8", label: "Agustus" },
    { value: "9", label: "September" },
    { value: "10", label: "Oktober" },
    { value: "11", label: "November" },
    { value: "12", label: "Desember" }
  ]

  interface SelectMonthProps {
  value: { value: string; label: string } | null
  onChange: (selectedOption: { value: string; label: string } | null) => void
}


const SelectMonth: React.FC<SelectMonthProps> = ({ value, onChange }) => {
  return (
    <Select
      options={monthOptions}
      value={value}
      onChange={onChange}
      placeholder="Pilih Bulan"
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

export default SelectMonth