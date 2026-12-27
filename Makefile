SLIDE_QMD_FILES := $(wildcard static/slides/*.qmd)
SLIDE_HTML_FILES := $(SLIDE_QMD_FILES:.qmd=.html)
SLIDE_PDF_FILES := $(SLIDE_QMD_FILES:.qmd=.pdf)
SLIDE_STYLES := $(wildcard static/slides/*.scss)

.PHONY: build all check html pdf open clean push

build: html pdf
	hugo --cleanDestinationDir

all: build

check:
	hugo --renderToMemory --noBuildLock

html: $(SLIDE_HTML_FILES)

pdf: $(SLIDE_PDF_FILES)

open: build
	open public/index.html

clean:
	rm -rf public/
	rm -f $(SLIDE_HTML_FILES) $(SLIDE_PDF_FILES)

static/slides/%.html: static/slides/%.qmd $(SLIDE_STYLES)
	uv run quarto render $<

static/slides/%.pdf: static/slides/%.html
	Rscript -e "renderthis::to_pdf('$<')"

push: build
	git pull
	git add .
	git commit -m "Make update"
	git push
