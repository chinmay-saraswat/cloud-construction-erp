# 🚀 GitHub Upload Guide - Construction ERP Document Center

This guide provides a professional repository setup for pushing this project to GitHub. It includes recommended metadata, descriptions, and the necessary commands.

---

## 📝 GitHub Repository Metadata

When creating the repository on GitHub, use these fields to make the project look professional and polished:

* **Repository Name:** `construction-erp-document-center` (or `cloud-construction-erp`)
* **Description:** 
  > A robust, production-ready ERP Document Center for construction projects. Built with Spring Boot 3, React 19, Nginx reverse proxy, and Docker Compose with dynamic environment configurations and an automated GitHub Actions CI/CD pipeline.
* **Visibility:** 🔓 Public or 🔒 Private (as per your preference)
* **Add .gitignore:** ❌ No (We have already created a custom root [`.gitignore`](file:///d:/cloud_construction/.gitignore) for you)
* **Add a license:** 📄 Optional (e.g., MIT License)
* **Topics/Tags:**
  `spring-boot` `react` `docker-compose` `nginx-reverse-proxy` `github-actions` `fullstack` `java` `javascript` `mysql` `developer-portfolio`

---

## 🛠️ Step-by-Step Push Commands

Open your terminal in `d:/cloud_construction` and execute the following:

### 1. Initialize and Stage Files
Ensure you are in the project folder and stage all files (the root `.gitignore` will automatically filter out `.env` and compiled binaries):
```bash
# Verify you are in the project root
cd d:/cloud_construction

# Check status to ensure untracked files are correct
git status

# Stage all files
git add .
```

### 2. Commit the Code
Create your initial commit:
```bash
git commit -m "feat: initial commit of ERP Document Center with Docker & CI/CD setup"
```

### 3. Rename Branch to Main
It is standard practice to use `main` as the default branch:
```bash
git branch -M main
```

### 4. Link Remote Repository & Push
Copy your new repository link from GitHub (e.g., `https://github.com/your-username/construction-erp-document-center.git`) and run:
```bash
# Link the remote repository
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push the code
git push -u origin main
```

---

## 🤖 Automated CI/CD Integration

Once you push to the `main` branch:
* The active GitHub Actions workflow configured in [`.github/workflows/ci-cd.yml`](file:///d:/cloud_construction/.github/workflows/ci-cd.yml) will trigger automatically.
* It will spin up runner VMs to:
  1. **Build the Backend:** Compiles Java 21 / Spring Boot using Maven.
  2. **Build the Frontend:** Builds the React 19 production bundle.
  3. **Validate Dockerization:** Test-builds both backend and frontend Docker images.
* You will see a green checkmark next to your commit on GitHub when all jobs pass!
