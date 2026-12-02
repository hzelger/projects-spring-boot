import EmployeeList from './components/EmployeeList'
import {defaults} from './services/worklog-service-generated'

defaults.baseUrl = import.meta.env.VITE_WORKLOG_BASE_URL || defaults.baseUrl

export function App() {
  return <EmployeeList/>
}

export default App