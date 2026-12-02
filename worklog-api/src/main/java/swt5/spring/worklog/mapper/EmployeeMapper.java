package swt5.spring.worklog.mapper;

import org.mapstruct.Mapper;
import swt5.spring.worklog.domain.Employee;
import swt5.spring.worklog.dto.EmployeeDto;

import java.util.List;


@Mapper(componentModel = "spring")
public interface EmployeeMapper {
    EmployeeDto toDto(Employee employee);
    List<EmployeeDto> toDtoList(List<Employee> employees);
}
