"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronDown, Check } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type Option = {
    value: string
    label: string
}

type Props = {
    options: Option[]
    selectedValue: string
    setSelectedValue: (value: string) => void
    icon: LucideIcon
    placeholder: string
}

export default function CustomDropdown({ options, selectedValue, setSelectedValue, icon: Icon, placeholder, }: Props) {

    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)
    const selectedOption = options.find(
        (option) => option.value === selectedValue
    )
    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)

        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    return (
        <div ref={dropdownRef} className="relative w-full sm:max-w-md">

            {/* Dropdown Button */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full items-center justify-between rounded-xl bg-dark px-4 py-3 text-white shadow-sm transition hover:opacity-90"
            >
                <div className="flex items-center gap-3">
                    <Icon size={19} />

                    <span className="text-sm font-medium">
                        {selectedOption?.label || placeholder}
                    </span>
                </div>

                <ChevronDown
                    size={20}
                    className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
            </button>

            {/* Dropdown Options */}
            {isOpen && (
                <div className="absolute left-0 top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-gray-100 bg-white p-2 shadow-xl">

                    {options.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => {
                                setSelectedValue(option.value)
                                setIsOpen(false)
                            }}
                            className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm transition ${selectedValue === option.value
                                ? "bg-blue-50 text-dark"
                                : "text-gray-600 hover:bg-gray-50"
                                }`}
                        >
                            <span>{option.label}</span>

                            {selectedValue === option.value && (
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-dark text-white">
                                    <Check size={13} />
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}