package swt5.spring.worklog.logic;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import swt5.spring.worklog.domain.Employee;
import swt5.spring.worklog.domain.LogbookEntry;

public interface WorkLogService {
  Employee syncEmployee(Employee employee);

  Optional<Employee> findEmployeeById(Long id);

  List<Employee> findAllEmployees();
}
