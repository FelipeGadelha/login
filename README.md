# 🔐 Sistema de Login — Fullstack

Sistema de autenticação completo com login por **email/senha** e **Google OAuth2**, desenvolvido com **Kotlin/Spring Boot 4** no backend e **Next.js 15** no frontend.

![Login System](https://img.shields.io/badge/Spring%20Boot-4.0.6-brightgreen?style=for-the-badge&logo=spring)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![Kotlin](https://img.shields.io/badge/Kotlin-2.2-purple?style=for-the-badge&logo=kotlin)
![Tailwind](https://img.shields.io/badge/Tailwind%20CSS-4-blue?style=for-the-badge&logo=tailwindcss)

---

## 📋 Funcionalidades

### Autenticação
- ✅ Login com email e senha
- ✅ Login com Google (OAuth2)
- ✅ Registro de novo usuário
- ✅ Recuperação de senha
- ✅ JWT (JSON Web Token) para sessões stateless
- ✅ Logout

### Gerenciamento de Usuário
- ✅ Edição de perfil (nome, avatar)
- ✅ Alteração de senha
- ✅ Visualização de dados da conta

### Segurança
- ✅ Senhas hasheadas com BCrypt
- ✅ Tokens JWT com HMAC-SHA256
- ✅ Proteção de rotas (middleware)
- ✅ Roles: `USER` e `ADMIN`
- ✅ CORS configurado
- ✅ Validação de dados no backend

### UI/UX
- ✅ Design premium com glassmorphism
- ✅ Animações suaves (fade-in, slide-up)
- ✅ Dark mode
- ✅ Responsivo (mobile-first)
- ✅ Estados de loading
- ✅ Toggle de visibilidade de senha

---

## 🛠️ Stack de Tecnologias

### Backend
| Tecnologia | Versão |
|---|---|
| Spring Boot | 4.0.6+ |
| Spring Security | 7.0 |
| Spring Data JPA | — |
| Kotlin | 2.2+ |
| Jakarta EE | 11 |
| JJWT | 0.12.6 |
| H2 Database | In-memory |
| Gradle (Kotlin DSL) | — |

### Frontend
| Tecnologia | Versão |
|---|---|
| Next.js | 15 |
| React | 19 |
| NextAuth.js (Auth.js) | v5 (beta) |
| Tailwind CSS | 4 |
| TypeScript | 5 |

---

## 📁 Estrutura do Projeto

```
login/
├── backend/                          # API Spring Boot (Kotlin)
│   ├── build.gradle.kts
│   ├── settings.gradle.kts
│   └── src/main/
│       ├── kotlin/com/felix/login/
│       │   ├── LoginApplication.kt       # Entry point
│       │   ├── config/
│       │   │   ├── SecurityConfig.kt     # Spring Security 7 config
│       │   │   ├── JwtConfig.kt          # JWT generation/validation
│       │   │   └── GlobalExceptionHandler.kt
│       │   ├── controller/
│       │   │   └── AuthController.kt     # REST endpoints
│       │   ├── dto/
│       │   │   └── AuthDtos.kt           # Request/Response DTOs
│       │   ├── filter/
│       │   │   └── JwtAuthenticationFilter.kt
│       │   ├── handler/
│       │   │   └── OAuth2AuthenticationSuccessHandler.kt
│       │   ├── model/
│       │   │   └── User.kt              # JPA Entity
│       │   ├── repository/
│       │   │   └── UserRepository.kt
│       │   └── service/
│       │       └── AuthService.kt
│       └── resources/
│           └── application.yml
│
└── frontend/                         # UI Next.js
    ├── package.json
    ├── .env.local
    └── src/
        ├── auth.ts                   # NextAuth config
        ├── middleware.ts             # Route protection
        ├── components/
        │   └── Providers.tsx         # SessionProvider
        ├── lib/
        │   └── api.ts               # Backend API client
        └── app/
            ├── layout.tsx
            ├── globals.css           # Design system
            ├── page.tsx              # Redirect logic
            ├── login/page.tsx        # Login page
            ├── register/page.tsx     # Register page
            ├── dashboard/page.tsx    # Protected dashboard
            ├── profile/page.tsx      # Profile management
            ├── forgot-password/page.tsx
            └── auth/callback/page.tsx  # OAuth2 callback
```

---

## 🚀 Como Executar

### Pré-requisitos
- **Java 21+** (JDK)
- **Node.js 18+** e npm
- (Opcional) Credenciais do Google Cloud para OAuth2

### 1. Backend

```bash
cd backend

# Configurar variáveis de ambiente (opcional)
# export GOOGLE_CLIENT_ID=seu-client-id
# export GOOGLE_CLIENT_SECRET=seu-client-secret
# export JWT_SECRET=sua-chave-secreta

# Executar
./gradlew bootRun
```

O backend estará disponível em `http://localhost:8080`.

> **H2 Console**: Acesse `http://localhost:8080/h2-console` para visualizar o banco de dados em memória.

### 2. Frontend (V1 - NextAuth)

```bash
cd frontend
npm install
npm run dev
```

### 3. Frontend (V2 - Manual/Sem Libs)

```bash
cd frontend-v2
npm install
npm run dev
```

O frontend estará disponível em `http://localhost:3000`.


---

## 🔑 API Endpoints

### Públicos (sem autenticação)

| Método | Endpoint | Descrição |
|---|---|---|
| `POST` | `/api/auth/login` | Login com email/senha |
| `POST` | `/api/auth/register` | Registro de novo usuário |
| `POST` | `/api/auth/forgot-password` | Solicitar recuperação de senha |
| `POST` | `/api/auth/reset-password` | Redefinir senha |

### Protegidos (requer JWT)

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/api/auth/me` | Obter perfil do usuário |
| `PUT` | `/api/auth/profile` | Atualizar perfil |
| `PUT` | `/api/auth/change-password` | Alterar senha |

### Admin (requer role ADMIN)

| Método | Endpoint | Descrição |
|---|---|---|
| `*` | `/api/admin/**` | Endpoints administrativos |

---

## 🔧 Configuração do Google OAuth2

1. Acesse o [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Crie um projeto ou selecione um existente
3. Vá em **Credenciais** → **Criar Credenciais** → **ID do cliente OAuth**
4. Configure as URIs de redirecionamento:
   - `http://localhost:8080/login/oauth2/code/google` (backend)
   - `http://localhost:3000/api/auth/callback/google` (frontend NextAuth)
5. Copie o **Client ID** e **Client Secret**
6. Atualize as variáveis de ambiente:

**Backend** (`application.yml` ou variáveis de ambiente):
```yaml
GOOGLE_CLIENT_ID=seu-client-id
GOOGLE_CLIENT_SECRET=seu-client-secret
```

**Frontend** (`.env.local`):
```env
GOOGLE_CLIENT_ID=seu-client-id
GOOGLE_CLIENT_SECRET=seu-client-secret
```

---

## 🗄️ Modelo de Dados

### User

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | `Long` | ID auto-gerado |
| `name` | `String` | Nome do usuário |
| `email` | `String` | Email (único) |
| `password` | `String?` | Senha (nullable para OAuth) |
| `provider` | `Enum` | `LOCAL` ou `GOOGLE` |
| `providerId` | `String?` | ID do provedor OAuth |
| `avatarUrl` | `String?` | URL do avatar |
| `role` | `Enum` | `USER` ou `ADMIN` |
| `createdAt` | `DateTime` | Data de criação |
| `updatedAt` | `DateTime` | Data de atualização |

---

## 📄 Licença

Este projeto é de uso pessoal/educacional.
