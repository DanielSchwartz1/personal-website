# Personal Website Template

![Forgejo Actions](https://img.shields.io/badge/Forgejo%20Actions-%23fb923c.svg?style=for-the-badge&logo=forgejo&logoColor=white)
![Kubernetes](https://img.shields.io/badge/k3s-%23326ce5.svg?style=for-the-badge&logo=kubernetes&logoColor=white)
![ArgoCD](https://img.shields.io/badge/Argo%20CD-%23ef7b4d.svg?style=for-the-badge&logo=argo-cd&logoColor=white)

This repository contains both the source code for my personal website https://schwartzdaniel.com and the **GitOps-driven infrastructure** (Kubernetes/Helm) that powers the entire project.

## Demo

![Demo](demo-picture.png)

---

## Tech Stack

The stack is built with a focus on **automation and SRE best practices**:

* **Infrastructure:** Linux VPS (Rocky Linux release 9.1)
* **Orchestration:** [k3s](https://k3s.io/) (Lightweight Kubernetes).
* **GitOps:** [ArgoCD](https://argoproj.github.io/cd/) for Continuous Deployment.
* **Automation:** [ArgoCD Image Updater](https://argocd-image-updater.readthedocs.io/) for automated image tracking via digest.
* **Registry:** [Harbor](https://goharbor.io/) (Self-hosted) for secure container image management.
* **CI/CD:** Forgejo Actions on a self-hosted runner: opengrep SAST scan, then Docker build and push. The pipeline lives in a private Forgejo repo.
* **Web Server:** Unprivileged Nginx (uid 101, port 8080, read-only root filesystem) with a strict Content-Security-Policy (`nginx/`).
* **Frontend:** Plain HTML/CSS/JS, self-hosted fonts (`app/fonts/`), no third-party requests. Same palette as [blog.schwartzdaniel.com](https://blog.schwartzdaniel.com) and [photos.schwartzdaniel.com](https://photos.schwartzdaniel.com).

---

## Automated Deployment Workflow (GitOps)

I have implemented a fully automated **"Push-to-Production"** pipeline:

1.  **Commit & Push:** Push the change to this repo's `main` branch, then start the build in the private Forgejo pipeline repo (Run workflow).
2.  **Scan & Build:** The pipeline clones this repo, runs an opengrep SAST scan (any finding stops it), adds the legal pages and builds the Docker image.
3.  **Push:** The image is pushed to my private Harbor registry using the `:dev` tag.
4.  **Sync:** The **ArgoCD Image Updater** detects a change in the image's `digest` (hash value) on Harbor.
5.  **Deploy:** ArgoCD automatically overrides the Helm parameters and rolls out the new image without any manual intervention.

---

## Latest writing

The "Latest writing" section is filled by `app/app.js` from
`https://blog.schwartzdaniel.com/latest.json`, which the blog generates on every
build (3 newest published posts). It updates without rebuilding this site. If the
blog is unreachable, only the "All posts on the blog" link is shown.

## Local preview

```bash
./preview.sh start    # http://<server-ip>:4322/
./preview.sh stop
```

On port 4322 the "Latest writing" section reads the local blog preview on port
4321 (start it in the blog repo with `./scripts/server.sh start`).

---

## Contribution

I welcome contributions to improve the website template.

---

## License

Distributed under the **MIT License**. See the `LICENSE` file for more information.