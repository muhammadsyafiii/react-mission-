const base = 'btn w-full'
const variants = {
  primary: 'btn-primary',
  outline: 'btn-outline',
  ghost: 'btn hover:bg-gray-100'
}

export default function Button({ children, onClick, type='button', variant='primary' }) {
  return (
    <button type={type} onClick={onClick} className={[base, variants[variant]].join(' ')}>
      {children}
    </button>
  )
}
