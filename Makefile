up:
	docker compose up --build -d

down:
	docker compose down

logs:
	docker compose logs -f

api-logs:
	docker compose logs -f api

ps:
	docker compose ps

reset:
	docker compose down -v

.PHONY: up down logs ps reset api-logs