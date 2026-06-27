# 🚀 NeonSocial Backend v5.0.0

Plataforma social híbrida inspirada em Instagram e TikTok, desenvolvida com arquitetura moderna e escalável.

## 📋 Funcionalidades Principais

✅ **Autenticação**
- JWT com Access e Refresh Tokens
- Hashing seguro de senhas com bcryptjs
- Proteção contra CSRF

✅ **Sistema de Posts**
- Criação, leitura e exclusão de posts
- Suporte a fotos e vídeos com HLS
- Moderação automática com IA
- Sistema de ranking de feed

✅ **Feed Personalizado**
- Algoritmo de recomendação com IA
- Precomputação de feeds
- Cache distribuído com Redis

✅ **Interações**
- Curtidas
- Comentários
- Compartilhamentos
- Salvos

✅ **Sistema de Notificações**
- Notificações em tempo real
- Push notifications via Firebase
- Fila de processamento com BullMQ

✅ **Processamento de Mídia**
- Upload para S3
- Transcodificação para HLS
- Geração de thumbnails

✅ **Infraestrutura**
- PostgreSQL com pgvector
- Redis para cache
- Kafka para eventos
- Docker e Docker Compose

## 🛠️ Tecnologias

- **Runtime**: Node.js 20+
- **Framework**: Fastify
- **Linguagem**: TypeScript
- **ORM**: Prisma
- **Banco de Dados**: PostgreSQL 15+
- **Cache**: Redis 7
- **Fila**: BullMQ
- **Stream**: Kafka
- **Cloud**: AWS S3

## 📦 Instalação

### Pré-requisitos
- Node.js 20+
- Docker e Docker Compose
- Git

### Passos

1. **Clone o repositório**
```bash
git clone https://github.com/NEONSOCIAL/neonsocial-backend-v5.git
cd neonsocial-backend-v5
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env
# Edite .env com suas configurações
```

4. **Inicie o Docker Compose**
```bash
npm run docker:up
```

5. **Execute as migrações**
```bash
npm run migrate:dev
```

6. **Inicie o servidor**
```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3000`
A documentação Swagger estará em `http://localhost:3000/docs`

## 🏗️ Arquitetura

```
Fastify API
    ↓
Middlewares (Auth, RateLimit, ErrorHandler)
    ↓
Serviços (Auth, User, Post, Feed, Media, etc)
    ↓
Prisma ORM
    ↓
PostgreSQL + Redis + Kafka
    ↓
S3 + CDN
```

## 📚 Documentação da API

A documentação interativa está disponível em:
```
http://localhost:3000/docs
```

### Endpoints Principais

**Autenticação**
- `POST /api/v5/auth/register` - Registrar novo usuário
- `POST /api/v5/auth/login` - Fazer login
- `POST /api/v5/auth/logout` - Fazer logout

**Posts**
- `GET /api/v5/posts/:postId` - Obter post
- `POST /api/v5/posts` - Criar post
- `DELETE /api/v5/posts/:postId` - Deletar post

**Feed**
- `GET /api/v5/feed/home` - Obter feed personalizado

**Mídia**
- `POST /api/v5/media/upload` - Upload de arquivo

**Notificações**
- `GET /api/v5/notifications` - Listar notificações
- `POST /api/v5/notifications/:id/read` - Marcar como lida

## 🧪 Testes

```bash
# Executar testes
npm test

# Modo watch
npm run test:watch

# Cobertura
npm run test:coverage
```

## 🐳 Docker

```bash
# Subir todos os serviços
npm run docker:up

# Derrubar
npm run docker:down

# Build da imagem
npm run docker:build
```

## 🚀 Deploy

### Produção com Docker

```bash
# Build
docker build -t neonsocial-backend-v5:latest .

# Run
docker run -p 3000:3000 --env-file .env neonsocial-backend-v5:latest
```

### Variáveis de Ambiente Críticas

```env
JWT_SECRET=sua_chave_super_secreta_aqui
DATABASE_URL=postgresql://...
REDIS_URL=redis://...
S3_ACCESS_KEY=...
S3_SECRET_KEY=...
```

## 📊 Versionamento

Segue SemVer (Semantic Versioning):
- **MAJOR**: Mudanças que quebram compatibilidade
- **MINOR**: Novas funcionalidades mantendo compatibilidade
- **PATCH**: Correções e ajustes menores

Versão atual: **5.0.0**

## 🔐 Segurança

- Autenticação JWT com expiração
- Rate limiting por IP/usuário
- Validação de entrada com Zod (futura)
- CORS configurável
- HTTPS obrigatório em produção

## 🤝 Contribuindo

1. Faça fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT.

## ✉️ Contato

Para dúvidas ou sugestões, entre em contato através do GitHub Issues.

---

**Status**: ✅ Pronto para produção
**Última atualização**: 2024
