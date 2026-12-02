# Employee Management System using Angular spring-boot mysql Full Stack Project



The Employee Management System is a comprehensive web application designed to streamline and enhance the management of employee-related tasks within an organization. This system utilizes a modern and efficient technology stack, including Spring Boot for the backend, Angular for the frontend, and MySQL for the database.

**Technology Stack:**

*Backend:*
- **Spring Boot:** The backend of the Employee Management System is built using Spring Boot, a Java-based framework known for its simplicity and ease of use. Spring Boot provides a robust and scalable foundation for developing enterprise-level applications.

- **MySQL:** The database layer is powered by MySQL, a reliable relational database management system. MySQL is utilized for storing and retrieving employee-related data, ensuring data integrity and efficiency in data management.

*Frontend:*
- **Angular:** The frontend of the application is developed using Angular, a powerful and dynamic front-end framework. Angular facilitates the creation of a responsive and interactive user interface, enabling seamless communication with the backend.

# Home Page
![Web capture_11-1-2024_143259_localhost](https://github.com/adityasurya4103/employee-management-system-angular-spring-boot-mysql/assets/97177344/f76ac939-84aa-480a-adaa-5f5a8b70f143)

# View all Employees Page
![Web capture_11-1-2024_143359_localhost](https://github.com/adityasurya4103/employee-management-system-angular-spring-boot-mysql/assets/97177344/d4538054-d230-4faa-9313-d0af96e64bc9)

# Update Existing Employee
![Web capture_11-1-2024_143434_localhost](https://github.com/adityasurya4103/employee-management-system-angular-spring-boot-mysql/assets/97177344/ccd9a275-7629-4261-bc65-fba9495dd537)

# Add New Employee
![Web capture_11-1-2024_143414_localhost](https://github.com/adityasurya4103/employee-management-system-angular-spring-boot-mysql/assets/97177344/2e1d666e-56bd-4e51-9481-4833cfa8753d)

# Delete Employee
![Screenshot (7)](https://github.com/adityasurya4103/employee-management-system-angular-spring-boot-mysql/assets/97177344/bf9c27c3-bc9b-4e14-8018-4b767062ac33)

# Admin Login Page
![login page](https://github.com/adityasurya4103/employee-management-system-angular-spring-boot-mysql/assets/97177344/c5c9339e-50eb-44fb-8966-af47dec94405)


# View Details of Particular Employee
![Web capture_11-1-2024_143456_localhost](https://github.com/adityasurya4103/employee-management-system-angular-spring-boot-mysql/assets/97177344/b86ad143-b360-4760-962a-f8e36f3bcab8)



**Key Features:**

1. **Home Page:**
   - The home page serves as the central hub, providing users with an intuitive and user-friendly interface. It includes quick links to essential features and announcements.

2. **View All Employee:**
   - Users, including administrators, can easily access a comprehensive list of all employees within the organization. The interface allows for efficient sorting, searching, and filtering of employee data.

3. **Add Employee Page:**
   - The system offers a dedicated page for adding new employees, featuring a well-designed form with form validation. This ensures that accurate and complete information is entered for each employee.

4. **Admin Panel:**
   - The admin panel is a secure section accessible only to authorized users. Admins have the authority to manage user roles, access control, and other administrative tasks.

5. **CRUD Operations:**
   - The system supports all essential CRUD (Create, Read, Update, Delete) operations. Users can add new employees, update existing records, delete unnecessary entries, and view detailed information about each employee.

6. **Form Validation:**
   - Robust form validation mechanisms are implemented to ensure the accuracy and completeness of data entered by users. This helps in maintaining data integrity and consistency.

**Backend Technology:**

The backend, powered by Spring Boot, handles data processing, business logic, and database interactions. It exposes RESTful APIs that the frontend consumes for seamless communication. Spring Boot's modular and organized structure simplifies code maintenance and promotes scalability.

**Frontend Technology:**

Angular, on the frontend, provides a dynamic and responsive user interface. It facilitates the creation of modular components and services, enhancing code maintainability and reusability. Angular's two-way data binding ensures real-time updates between the user interface and backend data.

In conclusion, the Employee Management System offers a robust solution for organizations to efficiently manage their workforce. The use of Spring Boot, Angular, and MySQL ensures a scalable, secure, and user-friendly platform for handling various employee-related tasks.

## Project requirement check

- **Angular:** present in `employee frontend final`.
- **Java, Spring Boot, Spring Data JPA, REST APIs, and MySQL:** present in the employee service (`emp_backend`).
- **Microservices:** the employee service is now separate from `auth-service`; both are routed through `api-gateway`.
- **Registration:** `/register` creates an account through the auth service. Passwords are stored as BCrypt hashes.
- **JWT:** not included. Login currently verifies credentials and returns a user profile; it does not issue a token or protect employee endpoints. Add JWT and route protection before deploying this as a production admin system.

## Run the services

Create the `emp` database and set `DB_USERNAME` / `DB_PASSWORD` as described in [RUNNING.md](RUNNING.md). Start each process in a separate terminal from this project directory:

1. Employee service: `cd emp_backend` then `run-backend.cmd` (port 8080).
2. Auth service: `cd auth-service` then `run-auth.cmd` (port 8082).
3. API gateway: `cd api-gateway` then `run-gateway.cmd` (port 8081).
4. Angular: `cd "employee frontend final"` then `npm start` (port 4200).

The frontend calls only the gateway. The gateway forwards `/api/v1/employees/**` to the existing employee service and `/api/auth/**` to the auth service. Set `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` for both backend services when they differ from the local defaults. Set `FRONTEND_ORIGIN` on the gateway when Angular is hosted on another origin.





