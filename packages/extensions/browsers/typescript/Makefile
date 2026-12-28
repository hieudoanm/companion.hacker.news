BUILD = .build
V2 = dist/v2
V3 = dist/v3
ARTIFACTS = ../download
ARTIFACT_NAME = extension-browser-hacker-news

.PHONY: build package zip xpi crx lint lint-check lint-fix typecheck test test-coverage format format-check clean

# Bundle the content script with esbuild and assemble dist/v2 (MV2) + dist/v3 (MV3).
build: typecheck
	pnpm exec rimraf $(BUILD) $(V2) $(V3)
	mkdir -p $(BUILD)
	pnpm exec esbuild src/content/index.ts --bundle --format=iife --target=es2022 --outfile=$(BUILD)/content.js
	# --- MV3 ---
	mkdir -p $(V3)
	cp $(BUILD)/content.js $(V3)/content.js
	cp public/manifest/v3/manifest.json $(V3)/manifest.json
	cp -R public/icons $(V3)/icons
	# --- MV2 ---
	mkdir -p $(V2)
	cp $(BUILD)/content.js $(V2)/content.js
	cp public/manifest/v2/manifest.json $(V2)/manifest.json
	cp -R public/icons $(V2)/icons

# Package both variants as .zip and .xpi, plus the MV3 .crx, into ../download/.
package: build zip xpi crx

zip:
	mkdir -p $(ARTIFACTS)
	rm -f $(ARTIFACTS)/$(ARTIFACT_NAME)-v2.zip $(ARTIFACTS)/$(ARTIFACT_NAME)-v3.zip
	cd $(V2) && zip -r $(CURDIR)/$(ARTIFACTS)/$(ARTIFACT_NAME)-v2.zip .
	cd $(V3) && zip -r $(CURDIR)/$(ARTIFACTS)/$(ARTIFACT_NAME)-v3.zip .

xpi:
	mkdir -p $(ARTIFACTS)
	pnpm exec web-ext build --source-dir $(V2) --artifacts-dir $(ARTIFACTS) --filename $(ARTIFACT_NAME)-v2.xpi --overwrite-dest
	pnpm exec web-ext build --source-dir $(V3) --artifacts-dir $(ARTIFACTS) --filename $(ARTIFACT_NAME)-v3.xpi --overwrite-dest

crx:
	mkdir -p $(ARTIFACTS)
	rm -f $(ARTIFACTS)/$(ARTIFACT_NAME)-v3.crx
	python3 scripts/make-crx.py $(V3) $(CURDIR)/$(ARTIFACTS)/$(ARTIFACT_NAME)-v3.crx $(CURDIR)/$(BUILD)/crx-key.pem

lint:
	pnpm exec eslint .

lint-check:
	pnpm exec eslint .

lint-fix:
	pnpm exec eslint . --fix

typecheck:
	pnpm exec tsc -p tsconfig.json --noEmit

test:
	pnpm exec vitest run

test-coverage:
	pnpm exec vitest run --coverage

format:
	pnpm exec prettier --cache --write .

format-check:
	pnpm exec prettier --cache --check .

clean:
	pnpm exec rimraf $(BUILD) dist coverage
