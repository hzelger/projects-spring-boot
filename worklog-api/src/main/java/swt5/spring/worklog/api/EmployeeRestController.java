package swt5.spring.worklog.api;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import swt5.spring.worklog.dto.EmployeeDto;
import swt5.spring.worklog.logic.WorkLogService;
import swt5.spring.worklog.mapper.EmployeeMapper;

import java.util.List;

@RestController
@Tag(name = "Employee Management", description = "Endpoints for managing employees")
@RequestMapping(value = "/worklog", produces = MediaType.APPLICATION_JSON_VALUE)
@Slf4j
@RequiredArgsConstructor
public class EmployeeRestController {
    private final WorkLogService workLogService;
    private final EmployeeMapper employeeMapper;

    @RequestMapping(value = "/hello", produces = MediaType.TEXT_PLAIN_VALUE)
    public String hello() {
        log.info("EmployeeRestController.hello() called");
        return "Hello from EmployeeRestController";
    }

    @GetMapping(value = "/employees")
    public List<EmployeeDto> getAllEmployees() {
        var employees = workLogService.findAllEmployees();
        return employeeMapper.toDtoList(employees);
    }

    // version with implicit exception handling, using a custom exception class
//    @GetMapping(value = "/employees/{id}")
//    public EmployeeDto getEmployeeById(@PathVariable Long id) {
//        var employee = workLogService.findEmployeeById(id);
//        return employee.map(employeeMapper::toDto).orElseThrow(() -> new EmployeeNotFoundException(id.toString()));
//    }

    // explicit exception handling, returning a ResponseEntity with appropriate status code
    @GetMapping(value = "/employees/{id}")
    @Operation(summary = "Get employee by ID", description = "Returns the employee with the specified ID, or a 404 Not Found status if the employee does not exist.")
    @ApiResponse(responseCode = "200", description = "Employee fetched successfully")
    @ApiResponse(responseCode = "404", description = "Employee not found")
    public ResponseEntity<EmployeeDto> getEmployeeById(@PathVariable Long id) {
        var employee = workLogService.findEmployeeById(id);
        return employee.map(employeeMapper::toDto)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
