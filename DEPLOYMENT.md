# Deploying the Application to Google Cloud Platform

This guide will walk you through deploying the frontend and backend applications to Google Cloud Run, with a PostgreSQL database on Cloud SQL.

## Prerequisites

1.  **Google Cloud SDK:** Install and initialize the `gcloud` CLI.
2.  **Docker:** Install Docker on your local machine.
3.  **Google Cloud Project:** Create a new Google Cloud project.

## Step 1: Set up PostgreSQL on Cloud SQL

1.  **Create a Cloud SQL for PostgreSQL instance:**
    *   Go to the Cloud SQL instances page in the Google Cloud Console.
    *   Click "Create instance" and choose "PostgreSQL".
    *   Give your instance an ID, set a strong password for the `postgres` user, and choose the desired region and zone.
    *   Under "Connectivity", select "Private IP" and set up a VPC network if you don't have one already. This is more secure.
    *   Click "Create".

2.  **Create a database:**
    *   Once the instance is created, go to the "Databases" tab and create a new database.

3.  **Get the connection name:**
    *   Go to the "Overview" tab of your instance and copy the "Connection name". It will be in the format `project:region:instance`.

## Step 2: Configure the Backend

1.  **Update `.env`:**
    *   From the project folder, update the `DATABASE_URL` in your `backend/.env` file. If you are running the commands from the parent folder, use the path `db-hackathon/backend/.env`. For Cloud SQL, the format is:
        `postgresql+psycopg2://<user>:<password>@/<database>?host=/cloudsql/<connection_name>`
    *   Replace `<user>`, `<password>`, `<database>`, and `<connection_name>` with your actual values.
    *   Update the `SECRET_KEY` with a strong, randomly generated secret.

## Step 3: Build and Push Docker Images

1.  **Enable Artifact Registry:**
    *   `gcloud services enable artifactregistry.googleapis.com`

2.  **Create a Docker repository:**
    *   `gcloud artifacts repositories create <repo-name> --repository-format=docker --location=<region>`

3.  **Authenticate Docker:**
    *   `gcloud auth configure-docker <region>-docker.pkg.dev`

4.  **Build and push the backend image:**
    *   Change into the project folder first if needed: `cd db-hackathon`
    *   `docker build -t <region>-docker.pkg.dev/<project-id>/<repo-name>/backend:latest -f backend/Dockerfile ./backend`
    *   `docker push <region>-docker.pkg.dev/<project-id>/<repo-name>/backend:latest`

5.  **Build and push the frontend image:**
    *   From the same project folder, run:
    *   `docker build -t <region>-docker.pkg.dev/<project-id>/<repo-name>/frontend:latest -f frontend/Dockerfile ./frontend`
    *   `docker push <region>-docker.pkg.dev/<project-id>/<repo-name>/frontend:latest`

## Step 4: Deploy to Cloud Run

1.  **Deploy the backend:**
    *   `gcloud run deploy backend --image <region>-docker.pkg.dev/<project-id>/<repo-name>/backend:latest --platform managed --region <region> --allow-unauthenticated`
    *   **Important:** During the deployment, you will be prompted to set environment variables. Set the `DATABASE_URL` and `SECRET_KEY` here, rather than including the `.env` file in your container. This is more secure.
    *   To connect to Cloud SQL, you also need to set up a Cloud SQL connection for your Cloud Run service. You can do this in the "Connections" tab of the Cloud Run service settings.

2.  **Deploy the frontend:**
    *   `gcloud run deploy frontend --image <region>-docker.pkg.dev/<project-id>/<repo-name>/frontend:latest --platform managed --region <region> --allow-unauthenticated`

## Step 5: Access Your Application

1.  **Backend URL:**
    *   After deploying the backend, Cloud Run will provide you with a URL. This is the URL of your FastAPI backend. You will need to update the `fetch` URL in your `frontend/src/components/Login.js` to point to this new URL.
    *   After updating the URL in your frontend code, you will need to rebuild and redeploy the frontend image.

2.  **Frontend URL:**
    *   Cloud Run will also provide a URL for your frontend service. This is the URL you can use to access your application in a web browser.

This guide provides a high-level overview. For more detailed information, please refer to the official Google Cloud documentation.
