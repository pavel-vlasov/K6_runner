# K6_runner
Lightweight PWA and runner: configure test scenarios through a graphical interface without writing JavaScript code and execute them on local or remote servers.

## Features

- Visual test scenario builder with support for all k6 executors.
- Real-time load adjustment using Externally Controlled.
- Configurable HTTP requests, headers, query parameters, and bodies.
- OAuth 2.0 authentication during setup.
- Parallel test execution across multiple runners.
- Multi-user support with isolated test executions.
- Live HTTP status counters and console output with log filtering.
- Optional full HTTP request and response logging.
- Integrated k6 Web Dashboard and downloadable HTML reports.
- Detailed test summary and performance metrics.
- Reusable templates, drafts, and test cloning.
- English and Russian interfaces.

## Architecture

| Component | Description | Port |
|---|---|---|
| PWA | Web interface for test management | 8780 |
| Runner | Load test execution server | 8443 |

Both components can run on the same machine or separate servers. Docker-based PWA supports automatic certificate pairing with password authentication.

No database is required.

## Requirements

- Docker Desktop or Docker Engine with Docker Compose v2.
- Google Chrome or Microsoft Edge.

Grafana k6 **v1.8.0** is included in the Runner image.

## Quick Start

### 1. Start the Runner

Navigate to the `k6-runner-docker` directory and initialize the configuration.

**Windows (PowerShell)**

```powershell
.\docker\setup.ps1
```

**Linux / macOS**

```bash
bash docker/setup.sh
```

Set a password of at least 12 characters.

Edit the generated `.env` file and configure the allowed API and OAuth origins.

```dotenv
RUNNER_TARGET_ORIGINS=https://api.example.com,https://auth.example.com
RUNNER_PWA_ORIGINS=http://127.0.0.1:8780,http://localhost:8780

RUNNER_SLOTS=4
RUNNER_MAX_VUS=250
RUNNER_LOG_MIB=256
```

Start the Runner:

```bash
docker compose up -d --build --wait
```

### 2. Start the PWA

Navigate to the `k6-pwa-docker` directory and run:

```bash
docker compose up -d --build --wait
```

Open **http://localhost:8780** in your browser.

### 3. Connect to the Runner

Open **Servers → Connect Server**, enter the Runner address and password.

| Deployment | Runner URL |
|---|---|
| Same machine (Docker) | `https://host.docker.internal:8443` |
| Local network | `https://192.168.1.100:8443` |
| Remote server | `https://runner.example.com:8443` |
| HTTPS tunnel | Public tunnel URL |

### 4. Run a Load Test

1. Click **+** to create a new test.
2. Select a connected Runner.
3. Configure API requests and authentication.
4. Select an executor and load parameters.
5. Click **Start**.

Monitor execution through the **Monitoring**, **k6 Summary**, and **k6 Web Dashboard** tabs.

## Container Management

Run these commands from the corresponding component directory.

| Action | Command |
|---|---|
| Start | `docker compose up -d` |
| Stop | `docker compose down` |
| Restart | `docker compose restart` |
| View logs | `docker compose logs -f` |
| Check status | `docker compose ps` |
| Rebuild | `docker compose up -d --build --wait` |
| Apply configuration | `docker compose up -d --force-recreate --wait` |

## Data Storage & Security

- Test results are stored in memory and cleared when the Runner restarts.
- Templates and drafts are stored in browser localStorage.
- TLS certificates are persisted in a Docker volume.
- Keep `.env` and `docker/private/` out of version control.
- Full HTTP logging and saved templates may contain sensitive API credentials.
