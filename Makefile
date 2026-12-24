# make          the same as make dev
# make dev      prepares the packages, starts the site and opens it in the browser
# On Windows without make, make.cmd does the same.

ifeq ($(shell node --version),)
$(error Node.js 22.12 or later is needed: https://nodejs.org/)
endif

.PHONY: dev start build preview check test update

dev start:
	@node tools/run.mjs dev

build preview check test update:
	@node tools/run.mjs $@
