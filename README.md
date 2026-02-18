# example-ecom-fraud-detection-service

Fraud detection orchestrator. Calls KYC and Risk Score services via request-promise to determine if a transaction should be allowed.

## API

- `POST /api/fraud/check` - Check fraud status (body: `{ customerId, amount }`)
- `GET /actuator/health` - Health check

## Running

```bash
npm start     # Starts on port 3087
npm test
```
