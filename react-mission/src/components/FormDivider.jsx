export default function FormDivider({ text = 'atau' }) {
  return (
    <div className="relative my-2">
      <div className="h-px bg-gray-200"></div>
      <span className="absolute inset-0 -top-3 mx-auto w-max bg-white px-3 text-xs text-gray-500">{text}</span>
    </div>
  )
}
