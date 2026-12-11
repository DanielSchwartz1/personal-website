# Personal Website Template

![Kubernetes](https://img.shields.io/badge/k3s-%23326ce5.svg?style=for-the-badge&logo=kubernetes&logoColor=white)
![ArgoCD](https://img.shields.io/badge/Argo%20CD-%23ef7b4d.svg?style=for-the-badge&logo=argo-cd&logoColor=white)

This repository contains both the source code for my personal website https://schwartzdaniel.com and the **GitOps-driven infrastructure** (Kubernetes/Helm) that powers the entire project.

## Demo

![Demo](demo-picture.png)

---

## Tech Stack

The stack is built with a focus on **automation and SRE best practices**:

* **Orchestration:** [k3s](https://k3s.io/) (Lightweight Kubernetes).
* **GitOps:** [ArgoCD](https://argoproj.github.io/cd/) for Continuous Deployment.
* **Automation:** [ArgoCD Image Updater](https://argocd-image-updater.readthedocs.io/) for automated image tracking via digest.
* **Registry:** [Harbor](https://goharbor.io/) (Self-hosted) for secure container image management.
* **CI/CD:** Self-hosted pipeline with a static code analysis (SAST) gate before every image build.
* **Web Server:** Unprivileged Nginx (non-root, read-only root filesystem) with a strict Content-Security-Policy (`nginx/`).
* **Frontend:** Plain HTML/CSS/JS, self-hosted fonts (`app/fonts/`), no third-party requests. Same look as [blog.schwartzdaniel.com](https://blog.schwartzdaniel.com) and [photos.schwartzdaniel.com](https://photos.schwartzdaniel.com).

---

## Automated Deployment Workflow (GitOps)

1.  **Scan:** Every build starts with a static code analysis of this repository; any finding stops the pipeline.
2.  **Build:** A new Docker image is built from a freshly updated base image.
3.  **Push:** The image is pushed to my private Harbor registry.
4.  **Sync:** The **ArgoCD Image Updater** detects a change in the image's `digest` (hash value) on Harbor.
5.  **Deploy:** ArgoCD automatically overrides the Helm parameters and rolls out the new image without any manual intervention.

The image is also rebuilt weekly, so base-image security fixes are picked up even without code changes.

---

## Latest writing

The "Latest writing" section is filled by `app/app.js` from
`https://blog.schwartzdaniel.com/latest.json`, which the blog generates on every
build. It updates without rebuilding this site. If the blog is unreachable, only
the "All posts on the blog" link is shown.

---

## Contribution

I welcome contributions to improve the website template.

---

## License

Distributed under the **MIT License**. See the `LICENSE` file for more information.
