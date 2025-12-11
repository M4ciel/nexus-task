# NexusTask Enterprise

A full-stack task management platform engineered for scalability and maintainability.

## 🏗 Architecture Highlights

- **Backend:** Python/Flask designed with **Service-Repository Pattern** and **Pydantic** for strict data validation.
- **Frontend:** React (Vite) utilizing **TanStack Query** for server-state management and **Custom Hooks** for logic decoupling.
- **Database:** PostgreSQL.
- **Observability:** Structured logging and OpenAPI (Swagger) documentation.
- **DevOps:** Fully containerized with Docker Compose.

## 🚀 Quick Start (Plug-and-Play)

1. **Clone & Run:**
    ```bash
    git clone [https://github.com/M4ciel/nexus-task.git](https://github.com/M4ciel/nexus-task.git)
    cd nexus-task
    docker-compose up --build
    ```

2. **Access:**
    - *App:* http://localhost:3000
    - *API Docs (Swagger):* http://localhost:5001/apidocs/

## ✅ Testing

Run the integration test suite directly inside the container:

    ```bash
    docker-compose exec backend pytest
    ```

## 🛠 Tech Stack
| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **UI** | Shadcn UI + Tailwind | Enterprise-grade accessibility and design system. |
| **State** | TanStack Query | Automatic caching, background refetching, and optimistic updates. |
| **Routing** | TanStack Router | Type-safe routing for rigorous navigation control. |
| **API** | Flask + Pydantic | Lightweight micro-framework with robust data validation layers. |
| **Doc** | Flasgger (OpenAPI) | Auto-generated interactive API documentation. |
| **Test** | Pytest | Integration testing with in-memory database strategy. |

---
Developed by Caio Maciel
