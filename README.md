# Cloud Computing Microservices E-Commerce Platform

This project is a cloud-native microservices-based e-commerce platform designed to demonstrate scalable distributed systems architecture. It consists of multiple independent services—including user management, product catalog, inventory tracking, shopping cart, order processing, payment handling, and notification systems—each running in its own containerized environment orchestrated via Docker Compose. The frontend is built with a modern React/TypeScript stack using Vite for fast development, while backend services are implemented in Python with Flask or similar frameworks. An Nginx reverse proxy handles load balancing and routing, ensuring efficient communication between services. This setup enables horizontal scalability, fault isolation, and easy deployment in cloud environments like AWS, GCP, or Azure, making it ideal for learning microservices patterns, containerization, and DevOps practices.

## Features

- **Microservices Architecture**: Modular design with independent services for better scalability and maintainability.
- **Containerization**: All services run in Docker containers for consistent deployment.
- **Load Balancing**: Nginx proxy for efficient request distribution.
- **Modern Frontend**: React with TypeScript and Vite for a responsive user interface.
- **Backend Services**: Python-based services for business logic.
- **Orchestration**: Docker Compose for local development and testing.

## Architecture

The platform comprises the following services:

- **Frontend**: React/TypeScript application served via Vite.
- **User Service**: Handles user authentication and profile management.
- **Product Service**: Manages product catalog and details.
- **Inventory Service**: Tracks stock levels and availability.
- **Cart Service**: Manages shopping cart functionality.
- **Order Service**: Processes and tracks orders.
- **Payment Service**: Handles payment processing (mock implementation).
- **Notification Service**: Sends emails or notifications for events.
- **Nginx**: Reverse proxy and load balancer.

Services communicate via REST APIs or message queues (to be implemented).

## Prerequisites

- Docker and Docker Compose installed on your system.
- Git for version control.
- Node.js and npm (for frontend development, if running outside containers).
- Python 3.x (for backend development, if running outside containers).

## Installation and Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/cloud-comp.git
   cd cloud-comp
   ```

2. **Build and run the services**:
   ```bash
   docker-compose up --build
   ```

   This will start all services in containers. The frontend will be available at `http://localhost:3000`, and backend services on their respective ports.

3. **Access the application**:
   - Frontend: Open `http://localhost:3000` in your browser.
   - API endpoints: Refer to individual service documentation (to be added).

## Development

### Running Services Individually

For development, you can run services outside containers:

1. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

2. **Backend Services** (example for one service):
   ```bash
   cd user-service
   pip install -r requirements.txt
   python main.py
   ```

### Environment Variables

Each service may require environment variables for configuration (e.g., database URLs, API keys). Check the `docker-compose.yml` and individual service files for details.

## Testing

- Run unit tests for individual services (if implemented).
- Use Docker Compose to test the full stack.

## Deployment

This project is designed for cloud deployment:

- Use Kubernetes for orchestration in production.
- Deploy to cloud platforms like AWS ECS, GCP Cloud Run, or Azure Container Instances.
- Configure CI/CD pipelines for automated deployment.

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature-name`.
3. Commit your changes: `git commit -m 'Add some feature'`.
4. Push to the branch: `git push origin feature-name`.
5. Open a pull request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

For questions or support, please open an issue on GitHub.