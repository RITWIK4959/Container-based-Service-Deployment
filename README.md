# Apache Web Server as a Container

## Abstract

This project demonstrates the creation and management of an Apache web server as a Docker container. The container is configured to run as a system startup service, hosting a web application accessible on port 80 for all client machines. This implementation showcases containerization technology for deploying web services in a corporate environment.

---

## AIM

To create and manage the Apache web server as a container and configure it as a system startup service, hosting a webpage at port 80 accessible to all client machines.

---

## Description

### What is a Container?

A container is a standard unit of software that packages up code and all its dependencies so the application runs quickly and reliably from one computing environment to another. A Docker container image is a lightweight, standalone, executable package of software that includes everything needed to run an application: code, runtime, system tools, system libraries and settings.

### Docker

Docker is an open-source lightweight virtualization tool. It is a containerizing platform in which users can run and deploy applications and their dependencies, forming containers that can run over any Linux infrastructure. Docker provides:

- **Isolation**: Applications run in isolated environments
- **Portability**: Containers can run on any system with Docker installed
- **Efficiency**: Lightweight compared to traditional virtual machines
- **Scalability**: Easy to scale applications horizontally

### Apache Web Server

Apache HTTP Server (Apache) is a popular open-source HTTP web server tool widely used for deploying webpages. It can be installed on any operating system and is known for:

- **Reliability**: Stable and production-ready
- **Flexibility**: Highly configurable
- **Performance**: Efficient handling of static and dynamic content
- **Security**: Regular security updates and patches

---

## Overview of Web Services

Web services, in the general meaning of the term, are services offered via the Web. In a typical Web services scenario, a user application sends a request to a service at a given URL using the HTTP protocol. The service receives the request, processes it, and returns a response.

An often-cited example of a Web service is that of static or dynamic pages in the web server, and the response provides what a user requested—it can be company information, advertisement of products and services, or connection to external applications running on different machines.

Web services and consumers of Web services are typically businesses, making Web services predominantly business-to-business (B-to-B) transactions. An enterprise can be the provider of Web services and also the consumer of other Web services.

### Goals

- To develop an efficient web service for a corporate to promote their business
- Developing Basic Web services as a container process
- Developing external programs to link with other applications like mail, database, news, chat, etc.

---

## Hardware Requirements

- **Intel machines** with 16 GB RAM / 40 GB HDD - 5 NOS
- Network connectivity for client access

## Software Requirements

- **Operating System**: Red Hat Enterprise Server 8.0 (or any Linux distribution)
- **Apache**: Included in Docker image (`httpd:latest`)
- **Docker**: Docker Engine installed on the system
- **Internet connectivity**: For downloading Docker images and dependencies
- **Node.js & npm**: For building the web application (development)

---

## Project Structure

```
apache-container/
├── Dockerfile              # Docker configuration for Apache container
├── dist/                  # Built web application files (served by Apache)
│   ├── assets/           # CSS and JavaScript files
│   └── index.html        # Main HTML file
├── src/                   # Source code (React application)
├── package.json           # Node.js dependencies
└── README.md             # This file
```

---

## Installation and Setup

### 1. Prerequisites

Ensure Docker is installed on your system:

```bash
# Check Docker installation
docker --version

# If not installed, install Docker (example for RHEL 8)
sudo yum install -y docker
sudo systemctl start docker
sudo systemctl enable docker
```

### 2. Build the Web Application

First, build the React application that will be served by Apache:

```bash
# Install dependencies
npm install

# Build the application
npm run build
```

This creates the `dist/` directory containing the production-ready web files.

### 3. Build the Docker Image

Build the Apache container image:

```bash
docker build -t apache-webserver:latest .
```

This command:
- Uses the `Dockerfile` to create an image
- Tags it as `apache-webserver:latest`
- Copies the `dist/` directory to Apache's document root (`/usr/local/apache2/htdocs/`)

### 4. Run the Container

Run the Apache container:

```bash
docker run -d \
  --name apache-container \
  -p 80:80 \
  --restart unless-stopped \
  apache-webserver:latest
```

**Parameters explained:**
- `-d`: Run in detached mode (background)
- `--name apache-container`: Name the container
- `-p 80:80`: Map container port 80 to host port 80
- `--restart unless-stopped`: Auto-restart policy
- `apache-webserver:latest`: Image name

### 5. Verify the Container

Check if the container is running:

```bash
# List running containers
docker ps

# Check container logs
docker logs apache-container

# Test the web server
curl http://localhost
```

---

## Configuring as System Startup Service

To ensure the Apache container starts automatically on system boot, create a systemd service:

### 1. Create Systemd Service File

Create `/etc/systemd/system/apache-container.service`:

```ini
[Unit]
Description=Apache Web Server Container
Requires=docker.service
After=docker.service

[Service]
Type=oneshot
RemainAfterExit=yes
ExecStart=/usr/bin/docker start apache-container
ExecStop=/usr/bin/docker stop apache-container
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target
```

### 2. Enable and Start the Service

```bash
# Reload systemd daemon
sudo systemctl daemon-reload

# Enable service to start on boot
sudo systemctl enable apache-container.service

# Start the service
sudo systemctl start apache-container.service

# Check service status
sudo systemctl status apache-container.service
```

### 3. Verify Auto-Start

Reboot the system and verify the container starts automatically:

```bash
# After reboot, check if container is running
docker ps | grep apache-container

# Check service status
sudo systemctl status apache-container.service
```

---

## Accessing the Web Service

Once the container is running, the web service is accessible:

- **Local access**: `http://localhost` or `http://127.0.0.1`
- **Network access**: `http://<server-ip-address>`
- **From client machines**: `http://<server-hostname-or-ip>`

### Firewall Configuration

If using a firewall, ensure port 80 is open:

```bash
# For firewalld (RHEL 8)
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --reload

# For ufw (Ubuntu/Debian)
sudo ufw allow 80/tcp
```

---

## Container Management Commands

### View Running Containers
```bash
docker ps
```

### View Container Logs
```bash
docker logs apache-container
docker logs -f apache-container  # Follow logs in real-time
```

### Stop the Container
```bash
docker stop apache-container
```

### Start the Container
```bash
docker start apache-container
```

### Restart the Container
```bash
docker restart apache-container
```

### Remove the Container
```bash
docker stop apache-container
docker rm apache-container
```

### Remove the Image
```bash
docker rmi apache-webserver:latest
```

### Execute Commands Inside Container
```bash
docker exec -it apache-container /bin/bash
```

---

## Updating the Web Application

To update the web content:

1. **Rebuild the application:**
   ```bash
   npm run build
   ```

2. **Rebuild the Docker image:**
   ```bash
   docker build -t apache-webserver:latest .
   ```

3. **Stop and remove the old container:**
   ```bash
   docker stop apache-container
   docker rm apache-container
   ```

4. **Run the new container:**
   ```bash
   docker run -d \
     --name apache-container \
     -p 80:80 \
     --restart unless-stopped \
     apache-webserver:latest
   ```

---

## Dockerfile Explanation

The `Dockerfile` used in this project:

```dockerfile
FROM httpd:latest
COPY ./dist/ /usr/local/apache2/htdocs/
```

**Line-by-line explanation:**
- `FROM httpd:latest`: Uses the official Apache HTTP Server image as the base
- `COPY ./dist/ /usr/local/apache2/htdocs/`: Copies the built web application files to Apache's default document root directory

---

## Troubleshooting

### Container won't start
```bash
# Check Docker daemon
sudo systemctl status docker

# Check container logs
docker logs apache-container

# Check port availability
sudo netstat -tulpn | grep :80
```

### Cannot access from network
- Verify firewall rules
- Check container port mapping: `docker port apache-container`
- Ensure container is running: `docker ps`

### Service doesn't start on boot
```bash
# Check service status
sudo systemctl status apache-container.service

# Check service logs
sudo journalctl -u apache-container.service

# Verify Docker service is enabled
sudo systemctl is-enabled docker
```

---

## Security Considerations

1. **Run containers as non-root user** (if possible)
2. **Keep Docker and images updated**
3. **Use specific image tags** instead of `latest` in production
4. **Implement SSL/TLS** for HTTPS (port 443)
5. **Configure Apache security headers**
6. **Regular security audits** of container images

---

## Conclusion

This project demonstrates:

- **Containerization Implementation**: Students can implement container technologies for corporate environments
- **Web Service Development**: Can develop interface programming for web with external applications
- **DevOps Practices**: Understanding of container orchestration and service management
- **Production Deployment**: Knowledge of deploying web services in containerized environments

### Benefits of Containerization

- **Consistency**: Same environment across development, testing, and production
- **Isolation**: Applications don't interfere with each other
- **Scalability**: Easy to scale horizontally
- **Portability**: Run anywhere Docker is installed
- **Resource Efficiency**: Lower overhead compared to VMs

### Future Enhancements

- Integration with external applications (mail, database, news, chat)
- Multi-container setup using Docker Compose
- Load balancing with multiple Apache instances
- SSL/TLS certificate management
- Automated CI/CD pipeline
- Monitoring and logging solutions

---

## References

- [Docker Documentation](https://docs.docker.com/)
- [Apache HTTP Server Documentation](https://httpd.apache.org/docs/)
- [Docker Hub - Apache Image](https://hub.docker.com/_/httpd)
- [Systemd Service Documentation](https://www.freedesktop.org/software/systemd/man/systemd.service.html)

---

## License

This project is for educational purposes as part of the DevOps curriculum.

---

**Author**: Ritwik Paramesh Medidi  
**Project**: Apache Web Server Container  
**Date**: 2024

