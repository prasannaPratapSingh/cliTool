const generateIngress = ({ appName }) => {
  return `apiVersion: networking.k8s.io/v1
kind: Ingress

metadata:
  name: ${appName}-ingress

spec:
  rules:
    - path: /
      pathType: Prefix
      backend:
        service:
          name: ${appName}-service
          port:
            number: 80
`;
};

export default generateIngress;