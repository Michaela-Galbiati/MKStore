# MK Store | Ateliê digital

Aplicação Vue 3 de portfólio para personalizar painéis de madeira e acompanhar pedidos fictícios. A expansão organiza a experiência em páginas reais com Vue Router (rotas hash, diretas e navegáveis em hospedagem estática).

| Página | Caminho |
| --- | --- |
| Início | `/#/` |
| Catálogo | `/#/catalogo` |
| Detalhes de modelo | `/#/catalogo/essencial` (também `classico`, `colecao`) |
| Configurador por modelo | `/#/configurador/essencial` |
| Carrinho | `/#/carrinho` |
| Checkout de demonstração | `/#/checkout-demo` |
| Histórico | `/#/pedidos` |
| Acompanhamento | `/#/pedidos/1`, quando existir |
| Sobre | `/#/sobre` |

O configurador combina dez madeiras, oito estampas e oito cores de borda com prévia ao vivo. O carrinho agrega composições iguais, permite alterar quantidades, remover itens e revisar o total ilustrativo. O checkout exige reconhecimento de que a solicitação é fictícia; não solicita contato, identidade, endereço, cartão ou qualquer dado pessoal. O histórico permite consultar e filtrar pedidos; status Solicitado, Em produção e Cancelado podem ser simulados em cada detalhe.

O armazenamento é local e normaliza somente os campos de modelos, composição, quantidade, status e histórico. Nenhuma requisição é feita a serviços externos. Dados de contato das versões anteriores não são importados. Os valores/dimensões não são preços ou ofertas comerciais. Não há pagamento, autorização, autenticação ou loja real.

## Executar

Node.js 20 e npm.

```sh
npm ci --legacy-peer-deps
npm run serve
npm test
npm run build
```

O build estático está em `dist/`. A API JSON Server original continua disponível para experimentos locais isolados via `npm run formulario`; a interface pública utiliza exclusivamente o armazenamento local.

## Organização

- `src/views/`: páginas da experiência.
- `src/components/atelier/`: prévia reutilizável.
- `src/domain/atelier.mjs`: regras de composição, carrinho e pedidos; `atelier.js`: reatividade/persistência Vue.
- `db/demo.json`: catálogo demonstrativo sem clientes.
- `tests/`: testes de catálogo, validação, carrinho, pedido, histórico e persistência.
