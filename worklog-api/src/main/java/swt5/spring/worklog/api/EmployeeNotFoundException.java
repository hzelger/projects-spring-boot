package swt5.spring.worklog.api;

public class EmployeeNotFoundException extends RuntimeException {
    public EmployeeNotFoundException(String message) {
        super("Employee not found: " + message);
    }
}
