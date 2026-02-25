import PasswordChecker from './PasswordChecker'

function App() {
  return (
    <main className='grid grid-cols-[auto_min(90%,760px)_auto] grid-rows-[68px_1fr] px-6 bg-slate-800 min-h-screen'>
      <h1 className='col-start-2 bg-slate-900 text-2xl font-bold flex justify-center items-center'>Strong Password Checker</h1>
      <div className='col-start-2 py-4 grid gap-4 content-start'>
        <PasswordChecker />
      </div>
    </main>
  )
}

export default App
