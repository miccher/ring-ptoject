/**
 * Pill-based single-select.
 * value: string  onChange: (newValue: string) => void
 */
export default function SingleSelect({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const selected = value === option
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`px-4 py-2 rounded-full text-sm border transition-all duration-150 ${
              selected
                ? 'bg-gold-500 border-gold-500 text-white font-medium'
                : 'bg-white border-gray-200 text-gray-600 hover:border-gold-300 hover:text-gold-700'
            }`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
