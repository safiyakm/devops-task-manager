
# DevOps Task Manager

A simple full-stack Task Manager application developed as part of the Faculty Internship Program.

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript
- Nginx

### Backend
- Node.js
- Express.js
- REST API
- In-memory task storage

### DevOps Tools
- Docker
- Docker Compose
- GitHub
- GitHub Actions
- GitHub Container Registry (GHCR)
- AWS EC2

## Application Features

- View all tasks
- Add new tasks
- Mark tasks as completed
- Delete tasks

## Project Structure

```text
devops-task-manager/
├── frontend/
├── backend/
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Run Locally Using Docker

1. Clone the repository.
2. Open the project directory.
3. Run:

```bash
docker compose up --build -d
```

4. Open http://localhost in your browser.

## Backend API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Health check |
| GET | /api/tasks | Retrieve tasks |
| POST | /api/tasks | Add a task |
| PATCH | /api/tasks/:id | Update task status |
| DELETE | /api/tasks/:id | Delete a task |

## Deployment

The application uses separate Docker images for the frontend and backend. GitHub Actions is used to build and publish these images to GitHub Container Registry. The application will be deployed on AWS EC2 using Docker Compose.

## Author
Dr.Safiya
