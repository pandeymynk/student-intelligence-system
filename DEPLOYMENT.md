# Student Intelligence System - Deployment Guide

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Development Setup](#local-development-setup)
3. [Production Deployment](#production-deployment)
4. [Infrastructure Setup](#infrastructure-setup)
5. [Monitoring and Observability](#monitoring-and-observability)
6. [Troubleshooting](#troubleshooting)
7. [Rollback Procedures](#rollback-procedures)

## Prerequisites

### Required Tools

- Docker & Docker Compose (latest version)
- Kubernetes 1.24+ (for production)
- AWS CLI v2
- kubectl
- Terraform (for IaC)
- Node.js 18+
- Python 3.9+

### AWS Account Setup

```bash
# Configure AWS credentials
aws configure

# Set up required environment variables
export AWS_PROFILE=student-intelligence
export AWS_REGION=ap-south-1
export AWS_ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
```

### Required AWS Services

- RDS PostgreSQL 15
- ElastiCache Redis 7
- ECR (Elastic Container Registry)
- ECS (Elastic Container Service)
- S3 (for backups and storage)
- CloudFront (CDN)
- Route53 (DNS)
- ACM (SSL certificates)

## Local Development Setup

### 1. Clone Repository

```bash
git clone https://github.com/studentintelligence/system.git
cd student-intelligence-system
```

### 2. Environment Configuration

```bash
# Copy environment template
cp .env.example .env.local

# Edit with your local settings
nano .env.local
```

### 3. Start Services with Docker Compose

```bash
# Start all services
docker-compose up -d

# Wait for services to be healthy
docker-compose ps

# View logs
docker-compose logs -f api

# Run database migrations
docker-compose exec api npm run migrate

# Seed initial data (optional)
docker-compose exec api npm run seed
```

### 4. Access Services

- Frontend: http://localhost:3000
- API: http://localhost:5000
- AI Service: http://localhost:8000
- Grafana: http://localhost:3001
- Prometheus: http://localhost:9090

## Production Deployment

### 1. AWS Infrastructure Setup

#### RDS PostgreSQL

```bash
aws rds create-db-instance \
  --db-instance-identifier student-db \
  --db-instance-class db.t3.medium \
  --engine postgres \
  --engine-version 15.1 \
  --master-username admin \
  --master-user-password $(openssl rand -base64 32) \
  --allocated-storage 100 \
  --storage-type gp3 \
  --multi-az \
  --backup-retention-period 30
```

#### ElastiCache Redis

```bash
aws elasticache create-cache-cluster \
  --cache-cluster-id student-cache \
  --cache-node-type cache.t3.medium \
  --engine redis \
  --engine-version 7.0 \
  --num-cache-nodes 1 \
  --automatic-failover-enabled
```

#### ECR Repositories

```bash
# Create ECR repositories
aws ecr create-repository --repository-name student-api
aws ecr create-repository --repository-name student-web
aws ecr create-repository --repository-name student-ai
```

### 2. Configure Secrets

```bash
# Store secrets in AWS Secrets Manager
aws secretsmanager create-secret \
  --name student-intelligence/db \
  --secret-string '{
    "username": "admin",
    "password": "YOUR_SECURE_PASSWORD",
    "engine": "postgres",
    "host": "student-db.c8xc9s8hsdjd.ap-south-1.rds.amazonaws.com",
    "port": 5432,
    "dbname": "student_intelligence"
  }'

aws secretsmanager create-secret \
  --name student-intelligence/stripe \
  --secret-string '{"secret_key": "sk_live_..."}'

aws secretsmanager create-secret \
  --name student-intelligence/jwt \
  --secret-string '{"secret": "YOUR_JWT_SECRET"}'
```

### 3. Build and Push Docker Images

```bash
# Login to ECR
aws ecr get-login-password --region ap-south-1 | docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.ap-south-1.amazonaws.com

# Build images
docker build -t student-api:latest ./server
docker build -t student-web:latest ./client
docker build -t student-ai:latest ./ai-service

# Tag images for ECR
docker tag student-api:latest $AWS_ACCOUNT_ID.dkr.ecr.ap-south-1.amazonaws.com/student-api:latest
docker tag student-web:latest $AWS_ACCOUNT_ID.dkr.ecr.ap-south-1.amazonaws.com/student-web:latest
docker tag student-ai:latest $AWS_ACCOUNT_ID.dkr.ecr.ap-south-1.amazonaws.com/student-ai:latest

# Push to ECR
docker push $AWS_ACCOUNT_ID.dkr.ecr.ap-south-1.amazonaws.com/student-api:latest
docker push $AWS_ACCOUNT_ID.dkr.ecr.ap-south-1.amazonaws.com/student-web:latest
docker push $AWS_ACCOUNT_ID.dkr.ecr.ap-south-1.amazonaws.com/student-ai:latest
```

### 4. Kubernetes Deployment

#### Create Namespace

```bash
kubectl create namespace production
```

#### Create Secrets

```bash
kubectl create secret generic db-credentials \
  --from-literal=postgres-url=postgresql://user:pass@host:5432/db \
  --namespace=production

kubectl create secret generic cache-credentials \
  --from-literal=redis-url=redis://:password@host:6379 \
  --namespace=production

kubectl create secret generic api-secrets \
  --from-literal=jwt-secret=YOUR_JWT_SECRET \
  --namespace=production

kubectl create secret generic payment-secrets \
  --from-literal=stripe-key=sk_live_... \
  --namespace=production
```

#### Deploy Services

```bash
# Apply Kubernetes manifests
kubectl apply -f k8s/api-deployment.yaml
kubectl apply -f k8s/web-deployment.yaml
kubectl apply -f k8s/ai-deployment.yaml

# Check deployment status
kubectl get deployments -n production
kubectl get pods -n production
```

### 5. Configure Ingress

```bash
kubectl apply -f k8s/ingress.yaml

# Get the Ingress IP
kubectl get ingress -n production
```

### 6. SSL/TLS Configuration

```bash
# Use cert-manager for automatic SSL
kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/v1.13.0/cert-manager.yaml

kubectl apply -f k8s/certificate.yaml
```

## Infrastructure Setup

### Terraform for IaC

```bash
# Initialize Terraform
cd infrastructure/terraform
terraform init

# Plan deployment
terraform plan -var-file=production.tfvars

# Apply configuration
terraform apply -var-file=production.tfvars
```

### CloudFront Distribution Setup

```bash
# Set up CDN with CloudFront
# Configure Origin: Load Balancer / API Gateway
# Set up caching behaviors for static assets
# Enable WAF for security
```

### Route53 DNS

```bash
# Create hosted zone
aws route53 create-hosted-zone \
  --name studentintelligence.in \
  --caller-reference $(date +%s)

# Create DNS records for services
# app.studentintelligence.in -> CloudFront
# api.studentintelligence.in -> ALB
# admin.studentintelligence.in -> ALB
```

## Monitoring and Observability

### Prometheus Setup

View metrics at: http://prometheus:9090

Key metrics to monitor:

- `http_requests_total` - Request count
- `http_request_duration_seconds` - Response time
- `db_pool_active_connections` - DB connections
- `error_rate` - Error percentage

### Grafana Dashboards

Access at: http://grafana:3001

Pre-configured dashboards:

- Overview Dashboard
- API Performance
- Database Metrics
- Cache Hit Ratio
- Error Tracking

### ELK Stack for Logging

```bash
# Deploy ELK with docker-compose
docker-compose -f monitoring/elk-compose.yml up -d

# Access Kibana at http://localhost:5601
```

### Sentry for Error Tracking

```bash
# Configure Sentry DSN in environment
SENTRY_DSN=https://key@sentry.io/project-id

# Errors are automatically tracked
```

## Troubleshooting

### Database Connection Issues

```bash
# Check database status
kubectl exec -it <pod-name> -- psql -U admin -d student_intelligence -c "SELECT version();"

# Verify credentials
aws secretsmanager get-secret-value --secret-id student-intelligence/db
```

### Pod Crashes

```bash
# Check pod logs
kubectl logs -f <pod-name> -n production

# Describe pod for events
kubectl describe pod <pod-name> -n production

# Check resource limits
kubectl top pods -n production
```

### Performance Issues

```bash
# Check metrics in Prometheus
# Navigate to http://prometheus:9090
# Query: rate(http_requests_total[5m])

# Check Grafana dashboards
# Review slow queries in database logs
```

## Rollback Procedures

### Rollback Kubernetes Deployment

```bash
# Get rollout history
kubectl rollout history deployment/student-api -n production

# Rollback to previous version
kubectl rollout undo deployment/student-api -n production

# Rollback to specific revision
kubectl rollout undo deployment/student-api --to-revision=2 -n production
```

### Database Rollback

```bash
# Restore from backup
aws rds restore-db-instance-from-db-snapshot \
  --db-instance-identifier student-db-restored \
  --db-snapshot-identifier student-db-snapshot

# Point application to restored instance
# Update environment variables and redeploy
```

### Emergency Stop

```bash
# Scale down all replicas
kubectl scale deployment student-api --replicas=0 -n production
kubectl scale deployment student-web --replicas=0 -n production
kubectl scale deployment student-ai --replicas=0 -n production

# Verify all pods are terminated
kubectl get pods -n production
```

## Health Checks

### Application Health

```bash
# API health
curl http://api:5000/health

# Database connection
curl http://api:5000/health/database

# Cache connection
curl http://api:5000/health/cache
```

### Infrastructure Health

```bash
# Kubernetes cluster
kubectl cluster-info

# Node status
kubectl get nodes

# Storage status
kubectl get pvc -n production
```

## Deployment Checklist

- [ ] All environment variables configured
- [ ] Database migrations completed
- [ ] Secrets created in AWS Secrets Manager
- [ ] Docker images built and pushed to ECR
- [ ] Kubernetes manifests reviewed
- [ ] TLS certificates configured
- [ ] Monitoring and alerting set up
- [ ] Backup and restore procedures tested
- [ ] Load testing performed
- [ ] Runbooks created for on-call team
- [ ] Deployment window scheduled
- [ ] Rollback plan documented
- [ ] Stakeholders notified

## Support and Escalation

For deployment issues:

1. Check logs: `kubectl logs` and Kibana
2. Check metrics: Prometheus and Grafana
3. Check Sentry for errors
4. Review runbooks in `/docs/runbooks`
5. Contact DevOps team on Slack: #student-intelligence-devops
