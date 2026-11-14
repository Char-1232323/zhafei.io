import AcademicHome from './academic/AcademicHome'
import AppShell from './app/AppShell'

function App() {
  const isPersonalSpace = new URLSearchParams(window.location.search).get('view') === 'personal'
  return isPersonalSpace ? <AppShell /> : <AcademicHome />
}

export default App
