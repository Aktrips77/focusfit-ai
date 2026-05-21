function InputCard({
  label,
  min,
  max,
  value,
  setValue,
  placeholder
}) {

  const handleChange = (e) => {

    let val = Number(e.target.value)

    // Prevent negative values
    if (val < min) {
      val = min
    }

    // Prevent values above max
    if (val > max) {
      val = max
    }

    setValue(val)
  }

  return (

    <div>

      <label className="block mb-2 text-sm text-zinc-300">
        {label}
      </label>

      <input
        type="number"
        min={min}
        max={max}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        className="w-full p-3 rounded-xl bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-green-500"
      />

    </div>
  )
}

export default InputCard