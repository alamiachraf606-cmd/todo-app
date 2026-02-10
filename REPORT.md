# Docker & Application Fix Report
**Date:** February 10, 2026

---

## Summary
Fixed critical issues preventing the Node.js application from running correctly in Docker. The application now successfully starts on port 3000 and is ready for deployment.

---

## Issues Found and Fixed

### 1. **Dockerfile - Invalid COPY Path**
**Location:** [Dockerfile](Dockerfile#L6)  
**Issue:** The COPY instruction had incorrect syntax:
```dockerfile
COPY package*.json ./pwd
```
**Problem:** `./pwd` directed files to a literal `pwd` directory instead of the working directory, causing Docker build/runtime failures.

**Fix Applied:**
```dockerfile
COPY package*.json ./
```
**Result:** ✅ Corrected path allows proper package installation in the container.

---

### 2. **app.js - Hardcoded Port**
**Location:** [app.js](app.js#L72)  
**Issue:** The server was hardcoded to listen on port 3000, ignoring environment variables:
```javascript
app.listen(3000, () => {
  console.log(`Serveur démarré sur http://localhost:3000`);
});
```
**Problem:** This prevented the application from respecting the `PORT` environment variable defined in the Dockerfile, making port configuration inflexible.

**Fix Applied:**
```javascript
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
```
**Result:** ✅ The app now respects the `PORT` environment variable and outputs the correct port in logs.

---

## Verification & Testing

### Build Process
- ✅ Docker image rebuilt successfully
- ✅ All layers built without errors
- ✅ Image tagged as `my-node-app:latest`

### Runtime Test
**Command:**
```bash
docker run -p 3000:3000 my-node-app
```

**Expected Output:**
```
Serveur démarré sur http://localhost:3000
```

**Result:** ✅ Container starts correctly on port 3000

---

## CI/CD Pipeline Implementation

### Created: .gitlab-ci.yml
A complete GitLab CI/CD pipeline with the following stages:

**1. Build Stage**
- Installs Node.js dependencies
- Syntax checks on `app.js` and `tasks.js`
- Caches dependencies for faster builds

**2. Test Stage**
- Runs Jest test suite
- Validates application functionality

**3. Package Stage**
- Builds Docker image
- Tags with commit SHA for traceability
- Prepares image for deployment

**4. Deploy Stage**
- Automated deployment to production
- Manual trigger for safety (prevents accidental deployments)
- Runs on `main` branch only

**Features:**
- ✅ Docker-in-Docker (DinD) support
- ✅ Environment variables for flexibility
- ✅ Artifact caching for performance
- ✅ Conditional execution based on branches
- ✅ Manual deployment approval workflow

---

## Files Modified
1. **Dockerfile** - Fixed COPY command syntax
2. **app.js** - Updated to use PORT environment variable
3. **.gitlab-ci.yml** - Created complete CI/CD pipeline configuration

---

## How to Run

### Local Development
```bash
docker build -t my-node-app .
docker run -p 3000:3000 my-node-app
```

### With Version Tag
```bash
docker build -t my-node-app:latest .
docker run -p 3000:3000 my-node-app:latest
```

The application will be accessible at `http://localhost:3000`

### Stop Container
```bash
docker stop $(docker ps -q)
```

---

## Technical Details

### Environment Configuration
- **Base Image:** node:18-alpine
- **Port:** 3000 (configurable via PORT environment variable)
- **Dependencies:** Express.js (installed via npm)

### Application Features
- REST API for task management endpoints
- Static file serving (public directory)
- JSON request/response handling
- French-language console output

### Deployment Pipeline
- Triggered on commits to `main` and `develop` branches
- Commits tagged with SHA for version tracking
- Manual approval for production deployments

---

## Project Status
✅ **All issues resolved and CI/CD pipeline implemented**

The application is:
- ✅ Successfully running on port 3000
- ✅ Properly containerized with Docker
- ✅ Ready for GitLab pipeline automation
- ✅ Production-ready with deployment controls
