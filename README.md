# MKStore | Showroom de interiores

Aplicação Vue 3 de portfólio para experimentar estilos e ambientes, personalizar painéis de madeira e acompanhar solicitações fictícias. Identidade espresso, nogueira, caramelo e areia, com degradês, fotografia de inspiração e transições responsivas. A expansão organiza a experiência em páginas reais com Vue Router (rotas hash, diretas e navegáveis em hospedagem estática).

| Página | Caminho |
| --- | --- |
| Início | `/#/` |
| Showroom de estilos e ambientes | `/#/showroom` |
| Biblioteca de materiais | `/#/materiais` |
| Catálogo | `/#/catalogo` |
| Detalhes de modelo | `/#/catalogo/essencial` (também `classico`, `colecao`) |
| Configurador por modelo | `/#/configurador/essencial` |
| Carrinho | `/#/carrinho` |
| Checkout de demonstração | `/#/checkout-demo` |
| Histórico | `/#/pedidos` |
| Acompanhamento | `/#/pedidos/1`, quando existir |
| Sobre | `/#/sobre` |

O showroom oferece quatro curadorias, três ambientes ilustrativos e seleção de modelo, parede e estilo. O botão de usar combinação aplica conscientemente sua escolha a um rascunho. A biblioteca tem 33 materiais filtráveis e prévia ampliada em modal acessível. O configurador combina dez madeiras, onze estampas e doze cores de borda com prévia ao vivo. O carrinho agrega composições iguais, permite alterar quantidades, remover itens e revisar o total ilustrativo. O checkout exige reconhecimento de que a solicitação é fictícia; não solicita contato, identidade, endereço, cartão ou qualquer dado pessoal. O histórico permite consultar e filtrar pedidos; status Solicitado, Em produção e Cancelado podem ser simulados em cada detalhe.

O armazenamento é local e normaliza somente os campos de modelos, composição, quantidade, status e histórico. Nenhuma requisição é feita a serviços externos. Dados de contato das versões anteriores não são importados. Os valores/dimensões não são preços ou ofertas comerciais. Não há pagamento, autorização, autenticação ou loja real.

## Executar

Node.js 20 e npm.

```sh
npm ci --legacy-peer-deps
npm run serve
npm test
npm run build
```

Os testes de navegador em `tests/browser-smoke.py` validam a jornada de ponta a ponta, modalidades de material e responsividade. As fotografias licenciadas da Wikimedia Commons são referências de interiores de terceiros, não trabalhos da marca; autor, origem e licença aparecem na página Sobre e em `src/domain/showroom.mjs`. Novas amostras de cor e estampas são estudos gráficos originais.

O build estático está em `dist/`. A API JSON Server original continua disponível para experimentos locais isolados via `npm run formulario`; a interface pública utiliza exclusivamente o armazenamento local.

## Organização

- `src/views/`: páginas da experiência.
- `src/components/atelier/`: prévia reutilizável.
- `src/domain/atelier.mjs`: regras de composição, carrinho e pedidos; `atelier.js`: reatividade/persistência Vue.
- `db/demo.json`: catálogo demonstrativo sem clientes.
- `tests/`: testes de catálogo, validação, carrinho, pedido, histórico e persistência.
