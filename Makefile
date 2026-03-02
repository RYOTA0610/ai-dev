include .env

.PHONY: up down build logs logs-front logs-back logs-db up-prod down-prod build-prod front back db-shell

up:
	docker compose up --build

down:
	docker compose down

build:
	docker compose build

up-prod:
	docker compose -f docker-compose.prod.yml up --build

down-prod:
	docker compose -f docker-compose.prod.yml down

build-prod:
	docker compose -f docker-compose.prod.yml build

logs:
	docker compose logs -f

logs-front:
	docker compose logs -f frontend

logs-back:
	docker compose logs -f backend

logs-db:
	docker compose logs -f db

front:
	cd frontend && npm run dev

back:
	cd backend && go run ./...

db-shell:
	docker compose exec db psql -U $${POSTGRES_USER:-app} -d $${POSTGRES_DB:-app}

