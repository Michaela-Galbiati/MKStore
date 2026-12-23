# MK Store | Ateliê digital

Aplicação de portfólio para personalização de painéis de madeira e acompanhamento de pedidos. A interface permite combinar 10 tipos de madeira, 8 estampas e 8 cores de borda, visualizar a composição e registrar solicitações demonstrativas.

## Funcionalidades

- Configurador responsivo com seleção acessível por teclado e prévia sincronizada.
- Validação de contato e composição antes de registrar a solicitação.
- Consulta de pedidos e alteração de status: Solicitado, Em produção, Cancelado.
- Modo demonstração: registros locais no navegador, sem autenticação, pagamentos ou integração comercial. Use apenas dados fictícios.
- Modo opcional com API JSON Server para exercitar os endpoints REST.

## Executar

Node.js 20 e npm.

```sh
npm ci --legacy-peer-deps
npm run serve
npm test
npm run build
```

A aplicação utiliza Vue 3, Vue Router 4 e Vue CLI. O build estático é gerado em `dist/` e usa rotas hash para funcionar em hospedagens estáticas.

Para usar a API local, execute `npm run formulario` em um terminal e `VUE_APP_API_URL=http://localhost:3000 npm run serve` em outro. O servidor cria uma cópia local da base demonstrativa, ignorada pelo Git.

## Organização

- `src/views/`: configurador e acompanhamento.
- `src/domain/`: catálogo, validação e persistência.
- `db/demo.json`: catálogo demonstrativo sem clientes.
- `tests/`: validação, correspondência entre catálogo e imagens, persistência e atualização de pedidos.

Projeto demonstrativo, não destinado ao uso com informações reais. A API opcional não fornece autenticação ou autorização.
