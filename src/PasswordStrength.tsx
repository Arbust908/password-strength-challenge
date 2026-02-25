interface PasswordStrengthProps {
  password: string
}

function evaluateStrength(password: string): { label: string; color: string } {
  const criteria = [
    password.length >= 8,
    /[a-z]/.test(password),
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^a-zA-Z0-9]/.test(password),
  ]
  const count = criteria.filter(Boolean).length

  if (count <= 2) return { label: 'Weak Password', color: 'rgb(255, 0, 0)' }
  if (count <= 4) return { label: 'Medium Password', color: 'rgb(255, 165, 0)' }
  return { label: 'Strong Password', color: 'rgb(0, 128, 0)' }
}

function PasswordStrength({ password }: PasswordStrengthProps) {
  const { label, color } = evaluateStrength(password)
  return (
    <span
      className="p-4 flex justify-center items-center"
      data-testid="password-strength"
      style={{ backgroundColor: color }}
    >
      {label}
    </span>
  )
}

export default PasswordStrength
