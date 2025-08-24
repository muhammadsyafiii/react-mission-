export default function InputField({ label, type='text', placeholder, value, onChange, name }) {
  return (
    <div className="space-y-1">
      {label && <label className="label" htmlFor={name}>{label}</label>}
      <input
        id={name}
        name={name}
        type={type}
        className="input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
      />
    </div>
  )
}
