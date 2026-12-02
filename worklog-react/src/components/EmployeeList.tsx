import {useState, useEffect} from 'react'
import {getAllEmployees, type EmployeeDto} from '../services/worklog-service-generated'
import Layout from './Layout'
import {errorToString} from '../util/util'
import {ok} from '@oazapfts/runtime'

export default function EmployeeList() {
  const [employees, setEmployees] = useState<EmployeeDto[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchEmployees() {
      try {
        setError(null)
        setEmployees(await ok(getAllEmployees()))
      } catch (err) {
        setError(errorToString(err))
      }
    }

    fetchEmployees()
  }, [])

  return (
    <Layout title={'List of Employees'} error={error}>
      <div className="row">
        <table className="table table-condensed">
          <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Date of Birth</th>
          </tr>
          </thead>

          <tbody>
            {employees.map((employee: EmployeeDto) =>
              <tr key={employee.id}>
                <td>{employee.firstName}</td>
                <td>{employee.lastName}</td>
                <td>{employee.dateOfBirth}</td>
              </tr>)
            }
          </tbody>
        </table>
      </div>
    </Layout>
  )
}