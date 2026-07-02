# API de Adoção de Pets

API RESTful desenvolvida em Node.js, Express e MySQL para gerenciamento de usuários, pets e adoções de animais de estimação.

O projeto utiliza autenticação com JWT, controle de acesso por perfil de usuário e organização em camadas.

## Funcionalidades

- Cadastro de usuários com perfil `admin` ou `adopter`
- Login com geração de token JWT
- Gerenciamento protegido de usuários
- Gerenciamento protegido de pets
- Listagem pública de pets disponíveis para adoção
- Adoção de pets por usuários com perfil `adopter`
- Controle de acesso por perfil
- Criptografia de senhas com bcrypt
- Testes manuais com REST Client

## Tecnologias Utilizadas

- Node.js
- Express
- MySQL
- mysql2
- bcrypt
- jsonwebtoken
- dotenv
- cors
- ESLint
- Prettier
- Nodemon
- REST Client

## Requisitos

- Node.js instalado
- MySQL instalado e em execução
- npm instalado
- Extensão REST Client no VS Code, caso queira executar os arquivos `.rest`

## Instalação

Após baixar ou clonar o projeto, instale as dependências:

```bash
npm install
```

Crie o arquivo `.env` a partir do exemplo:

```bash
copy .env.example .env
```

Edite o arquivo `.env` com as configurações do seu MySQL.

## Variáveis de Ambiente

Exemplo de configuração:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=pets_db
JWT_SECRET=sua_chave_secreta
JWT_EXPIRES_IN=1h
```

## Banco de Dados

O banco utilizado pela aplicação se chama:

```text
pets_db
```

O script de criação está em:

```text
src/database/schema.sql
```

O banco possui três entidades principais:

### users

Representa os usuários do sistema.

| Campo      | Descrição                               |
| ---------- | --------------------------------------- |
| `id`       | Identificador único                     |
| `name`     | Nome completo                           |
| `email`    | E-mail único                            |
| `password` | Senha criptografada                     |
| `phone`    | Telefone                                |
| `role`     | Perfil do usuário: `admin` ou `adopter` |

### pets

Representa os pets disponíveis ou adotados.

| Campo         | Descrição                           |
| ------------- | ----------------------------------- |
| `id`          | Identificador único                 |
| `name`        | Nome do pet                         |
| `age`         | Idade aproximada                    |
| `species`     | Espécie                             |
| `size`        | Porte: `small`, `medium` ou `large` |
| `status`      | Situação: `available` ou `adopted`  |
| `description` | Descrição opcional                  |

### adoptions

Relaciona usuários e pets adotados.

| Campo           | Descrição                |
| --------------- | ------------------------ |
| `id`            | Identificador único      |
| `user_id`       | ID do usuário que adotou |
| `pet_id`        | ID do pet adotado        |
| `adoption_date` | Data da adoção           |

## Execução

Para iniciar o servidor em modo desenvolvimento:

```bash
npm run dev
```

A API ficará disponível em:

```text
http://localhost:3000
```

## Rotas Públicas

| Método | Rota              | Descrição                          |
| ------ | ----------------- | ---------------------------------- |
| `GET`  | `/`               | Rota inicial da API                |
| `POST` | `/users`          | Cadastra um novo usuário           |
| `POST` | `/login`          | Realiza login e retorna token JWT  |
| `GET`  | `/pets/available` | Lista pets disponíveis para adoção |

## Rotas Protegidas De Usuários

Todas exigem token JWT.

| Método   | Rota         | Acesso                       | Descrição                 |
| -------- | ------------ | ---------------------------- | ------------------------- |
| `GET`    | `/users`     | `admin`                      | Lista todos os usuários   |
| `GET`    | `/users/:id` | `admin` ou próprio `adopter` | Busca usuário por ID      |
| `PUT`    | `/users/:id` | `admin` ou próprio `adopter` | Atualiza dados do usuário |
| `DELETE` | `/users/:id` | `admin`                      | Remove um usuário         |

O campo `role` não pode ser atualizado via `PUT /users/:id`.

## Rotas Protegidas De Pets

Todas exigem token JWT e perfil `admin`.

| Método   | Rota        | Descrição             |
| -------- | ----------- | --------------------- |
| `GET`    | `/pets`     | Lista todos os pets   |
| `GET`    | `/pets/:id` | Busca pet por ID      |
| `POST`   | `/pets`     | Cadastra novo pet     |
| `PUT`    | `/pets/:id` | Atualiza dados do pet |
| `DELETE` | `/pets/:id` | Remove pet disponível |

Pets são cadastrados com `status` padrão `available`.

O `status` não pode ser alterado manualmente pelas rotas de pets.

Pets com `status` igual a `adopted` não podem ser removidos.

## Rotas Protegidas De Adoções

Todas exigem token JWT.

| Método | Rota         | Acesso    | Descrição                |
| ------ | ------------ | --------- | ------------------------ |
| `GET`  | `/adoptions` | `admin`   | Lista todas as adoções   |
| `POST` | `/adoptions` | `adopter` | Realiza adoção de um pet |

Regras da adoção:

- Apenas usuários `adopter` podem adotar pets.
- O pet precisa estar com `status` igual a `available`.
- Após a adoção, o pet passa para `status` igual a `adopted`.
- Um usuário não pode adotar o mesmo pet mais de uma vez.

## Autenticação E Autorização

O login é feito pela rota:

```text
POST /login
```

Exemplo de corpo da requisição:

```json
{
  "email": "admin@email.com",
  "password": "123456"
}
```

Resposta esperada:

```json
{
  "token": "token_jwt_gerado"
}
```

O token deve ser enviado nas rotas protegidas usando o cabeçalho:

```text
Authorization: Bearer SEU_TOKEN
```

O token JWT contém:

```json
{
  "userId": 1,
  "role": "admin"
}
```

Os perfis utilizados são:

| Perfil    | Permissões                                          |
| --------- | --------------------------------------------------- |
| `admin`   | Gerencia usuários, pets e lista adoções             |
| `adopter` | Consulta e atualiza próprio perfil, realiza adoções |

## Testes Da API

Os testes manuais estão na pasta:

```text
tests
```

Arquivos disponíveis:

```text
tests/usuariosAuth-test.rest
tests/pets-test.rest
tests/adocoes-test.rest
```

Para executar os testes:

1. Crie o banco com `src/database/schema.sql`.
2. Inicie o servidor com `npm run dev`.
3. Abra os arquivos `.rest` no VS Code.
4. Execute as requisições na ordem em que aparecem.
5. Nas requisições de login, copie o token retornado.
6. Cole o token nas variáveis do topo do arquivo `.rest`.

Exemplo:

```http
@adminToken = COLE_TOKEN_ADMIN_AQUI
@adopterToken = COLE_TOKEN_ADOPTER_AQUI
```

Depois disso, as rotas protegidas usam:

```http
Authorization: Bearer {{adminToken}}
```

Ordem recomendada dos testes:

```text
1. tests/usuariosAuth-test.rest
2. tests/pets-test.rest
3. tests/adocoes-test.rest
```

## Scripts Disponíveis

| Comando                | Descrição                             |
| ---------------------- | ------------------------------------- |
| `npm run dev`          | Inicia o servidor com Nodemon         |
| `npm start`            | Inicia o servidor com Node            |
| `npm run lint`         | Executa o ESLint                      |
| `npm run lint:fix`     | Corrige problemas possíveis do ESLint |
| `npm run format`       | Formata os arquivos com Prettier      |
| `npm run format:check` | Verifica formatação com Prettier      |

## Estrutura Do Projeto

```text
.
├── src
│   ├── config
│   │   └── banco.js
│   ├── controllers
│   │   ├── adocoesController.js
│   │   ├── loginController.js
│   │   ├── petsController.js
│   │   └── usuariosController.js
│   ├── database
│   │   └── schema.sql
│   ├── middlewares
│   │   ├── autenticacaoMiddleware.js
│   │   └── perfilMiddleware.js
│   ├── models
│   │   ├── adocoesModel.js
│   │   ├── petsModel.js
│   │   └── usuariosModel.js
│   ├── routes
│   │   ├── adocoesRoutes.js
│   │   ├── loginRoutes.js
│   │   ├── petsRoutes.js
│   │   └── usuariosRoutes.js
│   └── services
│       ├── adocoesService.js
│       ├── loginService.js
│       ├── petsService.js
│       └── usuariosService.js
├── tests
│   ├── adocoes-test.rest
│   ├── pets-test.rest
│   └── usuariosAuth-test.rest
├── app.js
├── server.js
├── package.json
├── .env.example
└── README.md
```

## Padronização De Código

O projeto utiliza ESLint e Prettier para manter o código padronizado.

Para verificar problemas de lint:

```bash
npm run lint
```

Para verificar formatação:

```bash
npm run format:check
```

Para formatar os arquivos:

```bash
npm run format
```
