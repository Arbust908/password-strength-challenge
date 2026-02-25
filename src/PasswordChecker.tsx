import { useState } from "react"
import PasswordStrength from "./PasswordStrength"

function PasswordChecker() {
  const [passwordValue, setPasswordValue] = useState('')
  const [inputType, setInputType] = useState('password')

  const handleToggleType = () => {
    if (inputType === 'password') {
      setInputType('text');
    } else {
      setInputType('password')
    }
  }
  const handleClearPassword = () => {
    setPasswordValue('')
  }
  const handleChange = (e) => {
    const value = e.target.value;
    setPasswordValue(value);
  }

  return (
    <>
      <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
        <label className="uppercase text-lg" htmlFor="passwordInput">
          Password
        </label>
        <input
          id="passwordInput"
          type={inputType}
          className="w-full rounded-xl ring ring-slate-700 bg-slate-900 p-2"
          onChange={handleChange}
          data-testid="password-input"
          placeholder="Enter password"
          aria-label="Password"
          value={passwordValue}
        />
      </form>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="px-4 py-2 rounded ring ring-slate-600 flex justify-center items-center w-full bg-slate-600 text-white hover:bg-slate-700 hover:ring-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 transition-colors duration-200 border-none"
          data-testid="toggle-visibility"
          onClick={handleToggleType}
        >
          {
            inputType === 'password'
              ? "Show Password"
              : "Hide Password"
          }
        </button>
        <button
          type="button"
          className="px-4 py-2 rounded ring ring-slate-600 flex justify-center items-center w-full  hover:ring-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 transition-colors duration-200 border-none"
          data-testid="clear-password"
          onClick={handleClearPassword}
        >
          Clear
        </button>
      </div>
      <PasswordStrength value={passwordValue} />
    </>
  )
}

export default PasswordChecker
