# Petro Dashboard

Dashboard de vendas em Angular 13, com processamento local de CSV, login de demonstração e área administrativa protegida.

## Caminho recomendado: Docker

Docker é o fluxo oficial deste projeto. A máquina host precisa apenas de Docker Desktop (ou Docker Engine) com Docker Compose. Node.js e npm **não precisam estar instalados no host**.

### Desenvolvimento

Na primeira execução, ou depois de alterar `package.json`/`package-lock.json`, use:

```bash
docker-compose up --build
```

Nas execuções seguintes, `docker-compose up` é suficiente, desde que a imagem e as dependências não tenham mudado.

Abra <http://localhost:4200>. O servidor Angular roda dentro do container e observa as alterações do código montado no volume.

```bash
docker-compose logs -f frontend
docker-compose down
```

O `Dockerfile.dev` instala as dependências com `npm ci` dentro da imagem. O volume nomeado `node_modules` mantém essas dependências dentro do Docker, sem criar `node_modules` no host.

### Environments Angular

Os arquivos `src/environments/environment.ts` e `src/environments/environment.prod.ts` já fazem parte do código-fonte. Eles não são gerados pelo Docker, por variável de shell ou por `npm start`.

- Desenvolvimento usa `environment.ts`.
- Build de produção usa `environment.prod.ts` por `fileReplacements` do `angular.json`.
- Atualmente eles contêm apenas credenciais fixas de demonstração; não são segredos e não devem receber credenciais reais.
- Uma configuração real deve ser definida por uma estratégia própria de backend/CI e não deve expor segredos no bundle Angular.

### Validação dentro do container

Não execute `npm` diretamente no host quando estiver usando Docker. Execute no serviço `frontend`:

```bash
docker-compose run --rm frontend npm run build
docker-compose run --rm frontend npm test -- --watch=false --browsers=ChromeHeadlessNoSandbox
```

### Imagem de produção

```bash
docker build -t petro-dashboard:production .
docker run --rm -p 8080:80 petro-dashboard:production
```

Abra <http://localhost:8080>. A imagem usa Nginx, não o servidor de desenvolvimento, e redireciona as rotas do Angular para `index.html`.

### Execução sem Docker (opcional)

Este fluxo só é necessário para quem já possui Node.js 16 e npm compatíveis no host. Ele não é o ambiente padronizado:

```bash
npm ci
npm start
npm run build
npm test -- --watch=false --browsers=ChromeHeadlessNoSandbox
```

Em caso de dúvida, use o fluxo Docker. Assim, Node, dependências e navegador de testes ficam definidos pelo projeto.

## Login de demonstração

As credenciais são somente demonstrativas; o frontend não substitui autenticação real:

- Usuário: `admin@petro.local`
- Senha: `admin123`

## Upload e componentes

O upload fica em `src/app/features/dashboard/upload/`:

- `upload.component.html`: seletor acessível do CSV, estado de leitura e download da planilha modelo.
- `upload.component.ts`: leitura do arquivo com `FileReader` e emissão do resultado para o dashboard.

O `VendasService`, em `src/app/core/services/vendas.service.ts`, valida o conteúdo, faz o parsing e agrupa as vendas por produto. O `DashboardComponent` coordena o estado e apresenta os resultados usando:

- `SalesChartComponent`: gráfico de quantidade por produto.
- `SalesTableComponent`: tabela filtrável, ordenável, paginada e exportável.
- `DetalheComponent`: detalhes das vendas de um produto.
- componentes de `src/app/shared/`: cards, painéis, feedback, tooltip, cabeçalho e rodapé reutilizáveis.

O gráfico e a tabela são renderizados depois de uma importação válida.

## Organização do código

- `src/app/core`: modelos, serviços e guardas de domínio; contém código ativo e não deve ser removida.
- `src/app/features/login`: feature de login.
- `src/app/features/dashboard`: upload, indicadores, gráfico, tabela e detalhes.
- `src/app/shared`: componentes reutilizáveis, como cabeçalho, painéis, feedback, tooltip, menu, rodapé e pipe de moeda.
- `src/assets`: modelo e fixtures de CSV.
- `docs/context`: decisões, requisitos, segurança e instruções de desenvolvimento.


