COMPOSE := docker compose
BACK    := back
FRONT   := front


setup:
	cd $(BACK) && uv sync
	@test -f $(BACK)/.env || (cp $(BACK)/.env.example $(BACK)/.env && python3 -c "import pathlib,secrets; p=pathlib.Path('$(BACK)/.env'); p.write_text(p.read_text().replace('DJANGO_SECRET_KEY=change_me_to_a_random_secret_key','DJANGO_SECRET_KEY='+secrets.token_urlsafe(50)))")
	cd $(FRONT) && pnpm install
	$(COMPOSE) up -d postgres

up:
	$(COMPOSE) up -d postgres

down:
	$(COMPOSE) down

logs:
	$(COMPOSE) logs -f postgres

db-shell:
	$(COMPOSE) exec postgres sh -c 'psql -U "$$POSTGRES_USER" -d "$$POSTGRES_DB"'

migrate:
	cd $(BACK) && uv run python manage.py migrate

migrations:
	cd $(BACK) && uv run python manage.py makemigrations

check:
	cd $(BACK) && uv run python manage.py check

back:
	cd $(BACK) && uv run python manage.py runserver

front:
	cd $(FRONT) && pnpm dev

test:
	cd $(BACK) && uv run python manage.py test

test-users:
	cd $(BACK) && uv run python manage.py test users -v 2

test-one:
	@test -n "$(T)" || { echo "Usage : make test-one T=users.tests.MeViewTests"; exit 1; }
	cd $(BACK) && uv run python manage.py test $(T) -v 2

.PHONY: setup up down logs db-shell migrate migrations check back front test test-users test-one