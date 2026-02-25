import { useState } from 'react'
import PasswordStrength from './PasswordStrength'

function PasswordChecker() {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  return (
    <>
      <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
        <label className="uppercase text-lg" htmlFor="passwordInput">
          Password
        </label>
        <input
          id="passwordInput"
          type={showPassword ? 'text' : 'password'}
          className="w-full rounded-xl ring ring-slate-700 bg-slate-900 p-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          data-testid="password-input"
          placeholder="Enter password"
          aria-label="Password"
        />
      </form>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="px-4 py-2 rounded ring ring-slate-600 flex justify-center items-center w-full bg-slate-600 text-white hover:bg-slate-700 hover:ring-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 transition-colors duration-200 border-none"
          data-testid="toggle-visibility"
          onClick={() => setShowPassword((prev) => !prev)}
        >
          {showPassword ? 'Hide Password' : 'Show Password'}
        </button>
        <button
          type="button"
          className="px-4 py-2 rounded ring ring-slate-600 flex justify-center items-center w-full hover:ring-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 transition-colors duration-200 border-none"
          data-testid="clear-password"
          onClick={() => setPassword('')}
        >
          Clear
        </button>
      </div>
      <PasswordStrength password={password} />
    </>
  )
}

export default PasswordChecker
