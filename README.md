# 🚀 Kubeforge

Kubeforge is a lightweight CLI tool that helps developers quickly generate production-ready Kubernetes manifests through an interactive terminal experience.

Instead of manually writing repetitive YAML files, Kubeforge guides you through a few prompts and generates the required Kubernetes resources for your application in seconds.

---

## ✨ Features

- Generate Kubernetes Deployments
- Generate Services
- Generate Ingress Resources
- Configure Service Types
  - ClusterIP
  - NodePort
  - LoadBalancer
- Resource Requests & Limits
- Interactive CLI Prompts
- Input Validation
- Fast and Developer Friendly


![npm](https://img.shields.io/npm/v/kubeforge)
![downloads](https://img.shields.io/npm/dm/kubeforge)

---

## 📦 Installation

Install globally using npm:

```bash
npm install -g kubeforge
```

Verify the installation:

```bash
kubeforge --version
```

---

## 🚀 Quick Start

Run the interactive generator:

```bash
kubeforge create
```

Kubeforge will ask a series of questions:

```text
? Enter the folder name
? Enter the image name
? Enter the port
? How many replicas do you want?
? Generate service manifest?
? Generate ingress manifest?
? Choose service type
```

---

## 📁 Generated Structure

Example output:

```text
my-app/
└── k8s/
    ├── deployment.yml
    ├── service.yml
    └── ingress.yml
```

---

## 📝 Deployment Example

Kubeforge generates Kubernetes Deployment manifests with:

- Configurable replicas
- Container image configuration
- Container port configuration
- CPU and memory requests
- CPU and memory limits
- Readiness probes
- Liveness probes

---

## 🌐 Service Support

Supported service types:

- ClusterIP
- NodePort
- LoadBalancer

---

## 🔒 Built-in Validation

Kubeforge validates:

- Application names
- Container ports
- Replica counts
- Docker image names
- Existing project folders

This helps prevent invalid Kubernetes configurations before manifests are generated.

---

## 🛠 Example Workflow

```bash
kubeforge create
```

Example:

```text
Folder Name: auth-service
Image: prasanna/auth-service:v1
Port: 3000
Replicas: 2
Generate Service: Yes
Generate Ingress: Yes
Service Type: NodePort
```

Generated manifests:

```text
auth-service/
└── k8s/
    ├── deployment.yml
    ├── service.yml
    └── ingress.yml
```

---

## 📋 Roadmap

Planned features:

- Namespace Generation
- ConfigMap Support
- Secret Generation
- Horizontal Pod Autoscaler (HPA)
- Helm Chart Generation
- Dockerfile Generation
- CI/CD Templates
- Kubernetes Best Practice Presets

---

## 🤝 Contributing

Contributions, feature requests, and suggestions are welcome.

Feel free to open issues and submit pull requests.

---

## 📄 License

ISC

---

Built with ❤️ for Kubernetes developers.