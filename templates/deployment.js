const generateDeployment = ({ appName, image, port, replicas }) => {
    return `apiVersion: apps/v1
kind: Deployment

metadata:
  name: ${appName}

spec:
  replicas: ${replicas}

  selector:
    matchLabels:
      app: ${appName}

  template:
    metadata:
      labels:
        app: ${appName}

    spec:
      containers:
        - name: ${appName}
          image: ${image}

          ports:
            - containerPort: ${port}
`
}

export default generateDeployment