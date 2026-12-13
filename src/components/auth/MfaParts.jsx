export function MfaCodeInput({ value, onChange }) {
  return (
    <div className="flex gap-2">
      {[...Array(6)].map((_, i) => (
        <input
          key={i}
          type="text"
          maxLength={1}
          value={value[i] || ""}
          onChange={(e) => {
            const vals = value.split("")
            vals[i] = e.target.value
            onChange(vals.join(""))
          }}
          className="w-10 h-10 rounded-lg border border-input text-center font-mono focus:ring-2 focus:ring-primary"
        />
      ))}
    </div>
  )
}

export default MfaCodeInput
