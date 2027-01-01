# all: assets
# 	@echo ""
# 	@python3 gen.py

.PHONY: astro

astro: node_modules
	npm run build

node_modules:
	npm ci --force

# The videos are not in git: fetch them to see them locally.
.PHONY: videos

VIDEOS_URL = https://github.com/LycheeOrg/LycheeOrg.github.io/releases/download/media-v1

videos:
	@mkdir -p public/videos
	@for name in pitch photographers v8 compare; do \
		curl -fL -o public/videos/$$name-landscape.mp4 $(VIDEOS_URL)/$$name-landscape.mp4 || exit 1; \
	done

clean: 
	@rm -fr dist

docker-build:
	docker build . -t test-lychee-docker --progress plain  

docker-run: docker-build
	docker run -p 9999:80 -t test-lychee-docker
