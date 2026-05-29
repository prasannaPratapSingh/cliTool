const generateService = ({ appName, port }) => {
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

  type: ClusterIP
`
}


export default generateService;