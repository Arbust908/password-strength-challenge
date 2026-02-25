interface PasswordStrenghtProps {
  value: string
}
interface StrengthObject {
  text: string;
  color: 'red' | 'orange' | 'green'
}

const WEAK = {
  text: 'Weak Password',
  color: 'red'
} satisfies StrengthObject;
const MEDIUM = {
  text: 'Medium Password',
  color: 'orange'
} satisfies StrengthObject;
const STRONG = {
  text: 'Strong Password',
  color: 'green'
} satisfies StrengthObject;

function usePasswordStrength(password: string) {
    let criteria = 0;
    const characters = password.split('')
    if (characters.some((c) => c >= 'A' && c <= 'Z')) criteria++
    if (characters.some((c) => c >= 'a' && c <= 'z')) criteria++
    if (characters.some((c) => c >= '0' && c <= '9')) criteria++
    const specialCharacters = '[]{}/\\|.><,:;=+_-)(*&^%$#@!~*'
    if (characters.some((c) => specialCharacters.includes(c))) criteria++
    if (password.length >= 8) criteria++
    return criteria >= 5 ? STRONG : criteria >= 3 ? MEDIUM : WEAK;
  }

function PasswordStrength(props: PasswordStrenghtProps) {
  const {
    value = ''
  } = props;

  const passwordStrength = usePasswordStrength(value);

  return (
    <span className="p-4 flex justify-center items-center" data-testid="password-strength" style={{ backgroundColor: passwordStrength.color }}>
      { passwordStrength.text }
    </span>
  )
}

export default PasswordStrength
