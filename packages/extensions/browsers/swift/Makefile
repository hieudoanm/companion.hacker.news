TYPESCRIPT_DIR = ../typescript
V3 = $(TYPESCRIPT_DIR)/dist/v3
ARTIFACTS = ../download
ARTIFACT_NAME = extension-browser-hacker-news
SAFARI_APP = Hacker News Companion
SAFARI_IDENTITY ?= -

.PHONY: safari clean

# Package the MV3 TypeScript build as a Safari web extension. The TypeScript
# build is always refreshed first so Safari never packages stale dist output.
# Requires macOS + Xcode (xcodegen only needed to regenerate the Xcode project).
# Set SAFARI_IDENTITY to a signing identity for a signed build; default is ad-hoc.
safari:
	$(MAKE) -C $(TYPESCRIPT_DIR) build
	rsync -a --delete --exclude .gitkeep $(V3)/ Resources/
	xcodebuild -project HackerNews.xcodeproj \
		-scheme HackerNews -configuration Release \
		-derivedDataPath build/dd \
		CODE_SIGN_IDENTITY="$(SAFARI_IDENTITY)" build
	mkdir -p $(ARTIFACTS)
	rm -f $(ARTIFACTS)/$(ARTIFACT_NAME)-safari.zip
	cd "build/dd/Build/Products/Release" && \
		zip -r -y $(CURDIR)/$(ARTIFACTS)/$(ARTIFACT_NAME)-safari.zip "$(SAFARI_APP).app"

clean:
	rm -rf build
