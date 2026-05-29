const generateService = ({
  appName,
  port,
  serviceType
}) => {
  return `apiVersion: v1
kind: Service

metadata:
  name: ${appName}-service

spec:
  selector:
    app: ${appName}

  ports:
    - protocol: TCP
      port: 80
      targetPort: ${port}

  type: ${serviceType}
`;
};

export default generateService;