"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Calendar, ChevronDown, ChevronUp } from "lucide-react"

interface DatePickerProps {
  onChange: (date: string) => void
  value: string
  label: string
  name: string
}

const DatePickerDark: React.FC<DatePickerProps> = ({ onChange, value, label, name }) => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(value ? new Date(value + "T00:00:00") : null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (value) {
      // Create date without timezone issues
      const dateParts = value.split("-")
      if (dateParts.length === 3) {
        const year = Number.parseInt(dateParts[0])
        const month = Number.parseInt(dateParts[1]) - 1 // Month is 0-indexed
        const day = Number.parseInt(dateParts[2])
        setSelectedDate(new Date(year, month, day))
      }
    }
  }, [value])

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()

  const months = [
    "Janvier",
    "Février",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre",
  ]

  const handlePrevMonth = (e: React.MouseEvent) => {
    e.preventDefault() // Prevent form submission
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const handleNextMonth = (e: React.MouseEvent) => {
    e.preventDefault() // Prevent form submission
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  const handleDateClick = (day: number) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
    const today = new Date()
    today.setHours(0, 0, 0, 0) // Reset time to compare only dates

    if (newDate >= today) {
      setSelectedDate(newDate)
      // Format date as YYYY-MM-DD without timezone issues
      const year = newDate.getFullYear()
      const month = String(newDate.getMonth() + 1).padStart(2, "0")
      const dayStr = String(newDate.getDate()).padStart(2, "0")
      const dateString = `${year}-${month}-${dayStr}`
      onChange(dateString)
      setIsOpen(false)
    }
  }

  const renderCalendar = () => {
    const calendar = []
    const today = new Date()
    today.setHours(0, 0, 0, 0) // Reset time to compare only dates

    for (let i = 0; i < firstDayOfMonth; i++) {
      calendar.push(<div key={`empty-${i}`} className="p-2"></div>)
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
      const isSelected =
        selectedDate &&
        date.getFullYear() === selectedDate.getFullYear() &&
        date.getMonth() === selectedDate.getMonth() &&
        date.getDate() === selectedDate.getDate()
      const isPast = date < today

      calendar.push(
        <button
          key={day}
          onClick={() => handleDateClick(day)}
          disabled={isPast}
          className={`p-2 rounded-full w-10 h-10 flex items-center justify-center transition-all ${
            isSelected
              ? "bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-sm"
              : isPast
                ? "text-gray-400 cursor-not-allowed"
                : "text-gray-200 hover:bg-gradient-to-r hover:from-rose-900 hover:to-pink-900"
          }`}
        >
          {day}
        </button>,
      )
    }

    return calendar
  }

  return (
    <div className="mb-4 relative">
      <label htmlFor={name} className="flex items-center gap-2 font-medium text-gray-200 mb-2">
        <Calendar className="w-4 h-4 text-rose-500" />
        {label}
      </label>
      <div
        className="border border-pink-500/30 focus-within:border-rose-500 focus-within:ring-2 focus-within:ring-rose-200 rounded-xl p-4 flex items-center cursor-pointer text-gray-200 hover:border-rose-300 transition-all duration-300 bg-white/5 backdrop-blur-sm"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="flex-grow">
          {selectedDate ? selectedDate.toLocaleDateString("fr-FR") : "Sélectionner une date"}
        </span>
        {isOpen ? (
          <ChevronUp className="transition-transform duration-200 text-rose-500" size={20} />
        ) : (
          <ChevronDown className="transition-transform duration-200 text-rose-500" size={20} />
        )}
      </div>
      {isOpen && (
        <div className="absolute z-50 mt-2 bg-gray-900 border border-pink-500/30 rounded-xl shadow-xl p-4 w-[300px]">
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={handlePrevMonth}
              className="p-1 rounded-full hover:bg-pink-800 text-rose-500 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <h3 className="text-lg font-semibold bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
              {months[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <button
              onClick={handleNextMonth}
              className="p-1 rounded-full hover:bg-pink-800 text-rose-500 transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"].map((day) => (
              <div key={day} className="text-center font-semibold text-rose-400 text-sm p-2">
                {day}
              </div>
            ))}
            {renderCalendar()}
          </div>
        </div>
      )}
    </div>
  )
}

export default DatePickerDark
