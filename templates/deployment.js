const generateDeployment = ({
  appName,
  image,
  port,
  replicas
}) => {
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

          resources:
            requests:
              cpu: "100m"
              memory: "128Mi"

            limits:
              cpu: "500m"
              memory: "512Mi"

          livenessProbe:
            httpGet:
              path: /
              port: ${port}

            initialDelaySeconds: 15
            periodSeconds: 10

          readinessProbe:
            httpGet:
              path: /
              port: ${port}

            initialDelaySeconds: 5
            periodSeconds: 5
`;
};

export default generateDeployment;