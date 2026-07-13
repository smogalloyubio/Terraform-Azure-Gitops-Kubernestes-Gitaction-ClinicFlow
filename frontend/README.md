# ClinicFlow Frontend (Docker Container)

This folder contains the build configuration and packaging scripts for containerizing the **ClinicFlow Frontend** with Docker and Nginx.

## Structure

* `/Dockerfile` - Uses a multi-stage build to compile the React/Vite application with Node.js and serve the optimized production files via an lightweight **Nginx** server listening on port `3000`.
* `/package.json` - Outlines the dependencies (React, Lucide icons, Motion, Vite, and Tailwind CSS).

## Source Files

The complete React frontend code runs live in this workspace. When ready to build or export this microservice independently:
1. Copy the contents of `/src` in this project into this directory's `/src` subfolder.
2. Copy `/index.html`, `/tsconfig.json`, `/vite.config.ts` into this directory.
3. Run `docker-compose up` at the project root to spin up the entire cluster!
