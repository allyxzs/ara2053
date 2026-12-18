.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara2053 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara2053 demo
grafico:
	./bin/ara2053 grafico assets/grafico.svg
serve:
	./bin/ara2053 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara2053 grafico /tmp/ara2053-grafico-check.svg
	diff assets/grafico.svg /tmp/ara2053-grafico-check.svg
	./bin/ara2053 demo > /dev/null
	./bin/ara2053 simulate exemplo/items.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
