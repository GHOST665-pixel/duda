# Lado a lado — comparador de emojis

Uma página simples para comparar como o mesmo emoji é desenhado no Android e no iPhone.

## Como abrir

Dê dois cliques no arquivo **`index.html`**. O comparador abrirá no seu navegador, sem precisar instalar nada.

É necessário estar conectado à internet para carregar as imagens dos emojis e a fonte da página.

## O que dá para fazer

- Buscar um emoji pelo nome em português, inclusive sem acentos.
- Colar um emoji diretamente no campo de busca.
- Navegar pelas categorias ou escolher um emoji aleatório.
- Aumentar ou diminuir os desenhos.
- Copiar o emoji selecionado.
- Baixar a comparação como uma imagem PNG.
- Usar `Ctrl + K` (`Cmd + K` no Mac) para ir direto à busca.

## Abrir com um servidor local (opcional)

Se preferir, execute nesta pasta:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000` no navegador.

## Sobre as imagens

As artes vêm dos pacotes `emoji-datasource-google` e `emoji-datasource-apple`, versão 15.1.2, reunidos pelo projeto [Emoji Data](https://github.com/iamcal/emoji-data) e servidos pelo jsDelivr.

Os desenhos podem variar conforme a versão do Android, do iOS e do aplicativo utilizado. Apple, iPhone, Google e Android pertencem aos seus respectivos proprietários.
