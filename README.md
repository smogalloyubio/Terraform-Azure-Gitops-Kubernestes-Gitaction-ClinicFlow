# ClinicFlow — Healthcare Management Platform

**ClinicFlow** is a professional, high-fidelity full-stack healthcare microservices application designed for scheduling, patient management, staff rosters, and transaction alerts.

This repository is pre-configured with independent backend Spring Boot services, a Postgres database container, and a modern responsive React frontend, ready to run locally via `docker-compose` or deploy onto Kubernetes.

---

## 🏗️ Architecture & Technologies

The application is structured into independent microservice projects communicating over REST APIs:

```
                  +--------------------------------+
                  |    ClinicFlow Client (React)   |
                  +--------------------------------+
                                  |
                                  | (REST APIs)
                                  v
                  +--------------------------------+
                  |      Appointment Service       | (Port 8083)
                  +--------------------------------+
                     /            |             \
      (REST queries)/             |              \(REST alerts)
                   v              v               v
    +-----------------+  +-----------------+  +----------------------+
    | Patient Service |  | Doctor Service  |  | Notification Service |
    |   (Port 8081)   |  |   (Port 8082)   |  |     (Port 8084)      |
    +-----------------+  +-----------------+  +----------------------+
            \                     |                     /
             \____________________|____________________/
                                  |
                                  v
                  +--------------------------------+
                  |     PostgreSQL Database        | (Port 5432/5400)
                  +--------------------------------+
```

### 1. Frontend Client (`/frontend`)
* **Stack**: React (v19), Vite, Tailwind CSS, Lucide Icons, Motion (v12) for animations.
* **Role**: Modern responsive portal featuring a unified Patient directory, Practitioner scheduling rosters, and an interactive **Live Microservice Topology and HTTP Log Tracer** visualizing internal microservice network requests in real-time.

### 2. Patient Service (`/patient-service`)
* **Stack**: Java 17, Spring Boot, Spring Data JPA, PostgreSQL.
* **Role**: Manages patient registration profiles.
* **Endpoints**:
  * `GET /api/patients` - List all patients
  * `GET /api/patients/{id}` - Fetch patient details
  * `POST /api/patients` - Register a patient
  * `PUT /api/patients/{id}` - Update demographics
  * `DELETE /api/patients/{id}` - Delete patient file

### 3. Doctor Service (`/doctor-service`)
* **Stack**: Java 17, Spring Boot, Spring Data JPA, PostgreSQL.
* **Role**: Manages staff specialties and standard working hours.
* **Endpoints**:
  * `GET /api/doctors` - List all doctors
  * `GET /api/doctors/{id}` - Fetch doctor details
  * `POST /api/doctors` - Add doctor profile
  * `PUT /api/doctors/{id}` - Update availability
  * `DELETE /api/doctors/{id}` - Delete doctor profile

### 4. Appointment Service (`/appointment-service`)
* **Stack**: Java 17, Spring Boot, Spring Data JPA, PostgreSQL, Spring RestTemplate.
* **Role**: Coordinates core scheduler logic. Inter-service REST queries are executed to validate if a patient and doctor exist prior to booking. Fires outbound event payload to the Notification Service once confirmed.
* **Endpoints**:
  * `GET /api/appointments` - View upcoming timeline
  * `POST /api/appointments` - Book appointment (triggers validations & notification cascade)
  * `PUT /api/appointments/{id}/status?status={STATUS}` - Transition status (`CONFIRMED`, `COMPLETED`, `CANCELLED`)
  * `DELETE /api/appointments/{id}` - Cancel appointment

### 5. Notification Service (`/notification-service`)
* **Stack**: Java 17, Spring Boot, Spring Data JPA, PostgreSQL.
* **Role**: Simulates confirmation messaging and health check alert dispatches.
* **Endpoints**:
  * `GET /api/notifications` - Retrieve log history
  * `POST /api/notifications` - Queue and dispatch new alert notification (SMS/Email simulation)

---

## ⚡ How to Run Locally with Docker Compose

You can build and spin up the entire multi-container environment (the 4 microservices, the React frontend, and the Postgres database) with a single command:

### Prerequisites
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### Execution

1. **Clone the repository** and open a terminal in the root folder.
2. **Launch the services**:
   ```bash
   docker-compose up --build
   ```
3. Once the build finishes and the health checks return green, open your browser to access:
   * **ClinicFlow Frontend Portal**: [http://localhost:3000](http://localhost:3000)
   * **PostgreSQL Database Client Access**: Connect to `localhost:5400` with username `postgres`, password `clinicpass`, database `clinicflow`.

---

## 🧪 Verifying the Application & Microservices Flow

You can manually verify the orchestrations using standard HTTP `curl` commands or through the interactive dashboard visualizer:

### 1. Test Patient Registration
```bash
curl -X POST http://localhost:8081/api/patients \
  -H "Content-Type: application/json" \
  -d '{"name": "Sarah Connor", "email": "sarah.connor@skymail.com", "phone": "(555) 019-2831", "gender": "Female", "address": "Los Angeles, CA"}'
```

### 2. Test Doctor Registration
```bash
curl -X POST http://localhost:8082/api/doctors \
  -H "Content-Type: application/json" \
  -d '{"name": "Dr. Gregory House", "email": "house@clinic.org", "specialization": "Diagnostic Medicine", "licenseNumber": "LIC-77491", "availability": "Mon-Fri (9am-5pm)"}'
```

### 3. Test Booking Orchestrator (Triggers Cascade)
```bash
curl -X POST http://localhost:8083/api/appointments \
  -H "Content-Type: application/json" \
  -d '{"patientId": 1, "doctorId": 1, "appointmentTime": "2026-07-15T10:30:00", "description": "Persistent leg muscle spasms."}'
```
This triggers **Appointment Service** which calls **Patient Service** (to check patient `1`), calls **Doctor Service** (to check doctor `1`), books the slot, and dispatches a REST alert request to **Notification Service** which logs a SMS confirmation!

### 4. Fetch Sent Notification Alerts
```bash
curl http://localhost:8084/api/notifications
```

---

## 🚀 Preparing for Kubernetes (Next Steps)

Since each service contains a production-ready, multi-stage, container-optimized `Dockerfile`, you can easily port this directly into Kubernetes:

1. **Build and Tag images** on your container registry (e.g., DockerHub, GCR):
   ```bash
   docker build -t your-registry/patient-service:1.0.0 ./patient-service
   ```
2. **Define Kubernetes Manifests**:
   * Create standard `Deployment` and ClusterIP `Service` declarations for each of the 4 microservices.
   * Establish a `PersistentVolumeClaim` and `StatefulSet` for PostgreSQL.
   * Deploy an Ingress Controller (like Nginx) or configure LoadBalancer resources to route traffic to the `frontend` container on Port `3000`.
