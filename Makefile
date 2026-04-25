.PHONY: help install dev test build deploy clean docker-up docker-down migrate seed

help:
	@echo "Student Intelligence System - Development Commands"
	@echo ""
	@echo "Development:"
	@echo "  make dev              - Start development environment"
	@echo "  make install          - Install all dependencies"
	@echo "  make test             - Run all tests"
	@echo "  make test-coverage    - Run tests with coverage"
	@echo "  make lint             - Run linters"
	@echo ""
	@echo "Database:"
	@echo "  make migrate          - Run database migrations"
	@echo "  make seed             - Seed initial data"
	@echo "  make db-reset         - Reset database (dev only)"
	@echo ""
	@echo "Docker:"
	@echo "  make docker-up        - Start Docker containers"
	@echo "  make docker-down      - Stop Docker containers"
	@echo "  make docker-logs      - Show Docker logs"
	@echo "  make docker-clean     - Clean Docker resources"
	@echo ""
	@echo "Production:"
	@echo "  make build            - Build production images"
	@echo "  make deploy           - Deploy to production"
	@echo "  make rollback         - Rollback to previous version"
	@echo ""

# Dependencies
install:
	cd client && npm install
	cd server && npm install
	cd ai-service && pip install -r requirements.txt

install-dev:
	cd client && npm install --legacy-peer-deps
	cd server && npm install --save-dev @types/node jest ts-jest
	cd ai-service && pip install -r requirements-dev.txt

# Development
dev: docker-up
	@echo "Development environment is running"
	@echo "Frontend: http://localhost:3000"
	@echo "API: http://localhost:5000"
	@echo "AI Service: http://localhost:8000"

dev-client:
	cd client && npm run dev

dev-server:
	cd server && npm run dev

dev-ai:
	cd ai-service && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Testing
test:
	cd server && npm test
	cd client && npm test -- --run

test-coverage:
	cd server && npm run test:coverage
	cd client && npm run test:coverage

test-e2e:
	cd client && npm run test:e2e

# Linting
lint:
	cd server && npm run lint
	cd client && npm run lint

lint-fix:
	cd server && npm run lint:fix
	cd client && npm run lint:fix

format:
	cd client && npx prettier --write src/
	cd server && npx prettier --write src/

# Building
build:
	cd client && npm run build
	cd server && npm run build

build-docker:
	docker build -t student-api:latest ./server
	docker build -t student-web:latest ./client
	docker build -t student-ai:latest ./ai-service

# Database
migrate:
	docker-compose exec api npm run migrate

migrate-dev:
	cd server && npm run migrate:dev

seed:
	docker-compose exec api npm run seed

db-reset: docker-down
	rm -rf postgres_data/
	docker-compose up -d postgres
	@sleep 5
	docker-compose exec postgres createdb -U student_admin student_intelligence
	make migrate

# Docker
docker-up:
	docker-compose up -d
	@echo "Waiting for services to be healthy..."
	@sleep 10
	docker-compose ps

docker-down:
	docker-compose down

docker-logs:
	docker-compose logs -f

docker-logs-api:
	docker-compose logs -f api

docker-logs-web:
	docker-compose logs -f web

docker-logs-ai:
	docker-compose logs -f ai-service

docker-clean:
	docker-compose down -v
	docker system prune -f

docker-build:
	docker-compose build

# Kubernetes
k8s-deploy:
	kubectl apply -f k8s/

k8s-status:
	kubectl get deployments -n production
	kubectl get pods -n production

k8s-logs:
	kubectl logs -f deployment/student-api -n production

k8s-shell:
	kubectl exec -it $(shell kubectl get pods -n production | grep student-api | head -1 | awk '{print $$1}') -n production -- /bin/sh

k8s-rollback:
	kubectl rollout undo deployment/student-api -n production
	kubectl rollout undo deployment/student-web -n production
	kubectl rollout undo deployment/student-ai -n production

# Production
deploy:
	@echo "Building and deploying to production..."
	git push origin main
	@echo "Check GitHub Actions for deployment status"

# Code Quality
security-audit:
	cd client && npm audit
	cd server && npm audit
	cd ai-service && pip-audit

type-check:
	cd client && npx tsc --noEmit
	cd server && npm run type-check

# Monitoring
monitor:
	@echo "Prometheus: http://localhost:9090"
	@echo "Grafana: http://localhost:3001"
	@echo "Admin password: admin"

health-check:
	curl http://localhost:5000/health
	curl http://localhost:3000/
	curl http://localhost:8000/health

# Utilities
clean:
	rm -rf node_modules dist build coverage .next
	find . -type d -name node_modules -exec rm -rf {} + 2>/dev/null || true
	find . -type d -name __pycache__ -exec rm -rf {} + 2>/dev/null || true
	find . -type f -name .DS_Store -delete

deep-clean: clean docker-clean
	echo "All cleaned!"

logs:
	docker-compose logs

ps:
	docker-compose ps

setup: install migrate seed
	@echo "Setup complete!"

reset: db-reset migrate seed
	@echo "Database reset complete!"

# API Documentation
docs:
	@echo "Generating API documentation..."
	cd server && npm run docs

# Team
team:
	@echo "Frontend Team: react, tailwind, vite"
	@echo "Backend Team: nodejs, express, postgresql"
	@echo "DevOps Team: docker, kubernetes, aws"
	@echo "AI Team: python, fastapi, tensorflow"
