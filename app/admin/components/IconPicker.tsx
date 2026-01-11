"use client"

import { iconMap } from "@/lib/icons"

// Group icons for better organization (optional, using simple flat list for now)
const icons = Object.keys(iconMap)

interface IconPickerProps {
    value: string
    onChange: (iconName: string) => void
}

export default function IconPicker({ value, onChange }: IconPickerProps) {
    return (
        <div className="w-full">
            <div className="grid grid-cols-6 sm:grid-cols-8 gap-3 max-h-60 overflow-y-auto p-2 bg-black/30 rounded-xl border border-white/10 custom-scrollbar">
                {icons.map((iconName) => {
                    const Icon = iconMap[iconName]
                    const isSelected = value === iconName

                    return (
                        <button
                            key={iconName}
                            type="button"
                            onClick={() => onChange(iconName)}
                            className={`
                                flex items-center justify-center p-3 rounded-lg transition-all duration-200
                                ${isSelected
                                    ? "bg-indigo-600 text-white ring-2 ring-indigo-400 ring-offset-2 ring-offset-black"
                                    : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                                }
                            `}
                            title={iconName}
                        >
                            <Icon className="w-6 h-6" />
                        </button>
                    )
                })}
            </div>
            {value && (
                <div className="mt-2 text-sm text-gray-400 flex items-center gap-2">
                    Selected: <span className="font-bold text-white">{value}</span>
                </div>
            )}
        </div>
    )
}
