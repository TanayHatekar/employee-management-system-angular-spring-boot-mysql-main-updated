# Run on JDK 24 or newer

The backend is intentionally compiled for Java 17. Java is backward compatible
with this target, so JDK 24 can compile and run it; changing the project target
to 24 is not required.

The provided Maven wrapper normally needs the `JAVA_HOME` environment variable.
Use `run-backend.cmd` instead: it discovers the JDK used by the `java` command
on your `PATH` and sets `JAVA_HOME` for that one run.

## Before starting

1. Confirm the JDK is visible in a new Command Prompt or PowerShell window:

   ```powershell
   java -version
   ```

   JDK 24 or any newer JDK is fine.

2. Start MySQL and create the `emp` database:

   ```sql
   CREATE DATABASE emp;
   ```

   Set its credentials in the terminal before you start the backend. The
   password is not stored in the project:

   ```powershell
   $env:DB_USERNAME = 'root'
   $env:DB_PASSWORD = 'your-real-mysql-password'
   ```

   If MySQL is on another host, set `DB_URL` as well, for example
   `jdbc:mysql://localhost:3306/emp`.

3. In one terminal, start the backend:

   ```powershell
   cd "emp_backend"
   .\run-backend.cmd
   ```

4. In a second terminal, start the Angular client:

   ```powershell
   cd "employee frontend final"
   npm install
   npm start
   ```

The backend listens on `http://localhost:8080` and Angular serves the UI at
`http://localhost:4200`.

## Start the added auth service and API gateway on Windows

The `auth-service` and `api-gateway` folders include Maven Wrapper scripts, so
you do not need to install Maven globally. Open one terminal per service from
the project root. For the auth service, set the same database credentials used
for the employee backend in that terminal, then run:

```powershell
cd auth-service
$env:DB_USERNAME = 'root'
$env:DB_PASSWORD = 'your-real-mysql-password'
.\run-auth.cmd
```

For the gateway, open another terminal from the project root and run:

```powershell
cd api-gateway
.\run-gateway.cmd
```

If your current terminal is already in `emp_backend`, first run `cd ..` to
return to the project root before entering either service folder. The first
Maven Wrapper run downloads Maven and project dependencies.

## Optional: configure JAVA_HOME permanently

If you prefer to invoke `mvnw.cmd` directly, set `JAVA_HOME` to your JDK folder
(the directory above `bin`), for example:

```powershell
[Environment]::SetEnvironmentVariable(
  'JAVA_HOME',
  'C:\Program Files\Eclipse Adoptium\jdk-24...',
  'User'
)
```

Close and reopen the terminal afterward. Do not point `JAVA_HOME` at the
`bin` directory itself.
