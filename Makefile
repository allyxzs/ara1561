.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1561 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1561 demo
grafico:
	./bin/ara1561 grafico assets/grafico.svg
serve:
	./bin/ara1561 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1561 grafico /tmp/ara1561-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1561-grafico-check.svg
	./bin/ara1561 demo > /dev/null
	./bin/ara1561 build exemplo/contrato.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
