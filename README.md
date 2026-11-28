"# exam-assignment-shui" 

Publik URL: https://gu5q8a7e7f.execute-api.eu-north-1.amazonaws.com

REST API för en digital anslagstavla. Serverless med AWS Lambda, API Gateway (HTTP API) och DynamoDB.

## Teknik

Node.js 22, Serverless Framework, Middy, DynamoDB, bcrypt (`bcryptjs`), JWT (`jsonwebtoken`), Zod.

## Struktur

```
src/
  handlers/      Tunna Lambda-handlers (HTTP in/ut)
  middlewares/   Middy: errorHandler, authenticate, validate
  schemas/       Zod-scheman
  services/      Affärslogik (ingen HTTP, ingen DynamoDB)
  db/            Repositories - all DynamoDB-kod
  utils/         errors, response, jwt
```

## Kom igång

```bash
npm install
cp .env.example .env     # sätt JWT_SECRET
npx serverless login     # Serverless Framework v4 kräver inloggning
npx serverless deploy
```

Deployen skriver ut den publika URL:en (`https://xxxx.execute-api.eu-north-1.amazonaws.com`).

## Endpoints (G)

| Metod  | Endpoint          | Åtkomst        |
| ------ | ----------------- | -------------- |
| POST   | `/auth/register`  | Publik         |
| POST   | `/auth/login`     | Publik         |
| GET    | `/posts`          | Publik (`?username=`) |
| GET    | `/posts/{postId}` | Publik         |
| POST   | `/posts`          | Inloggad       |
| PUT    | `/posts/{postId}` | Inloggad ägare |
| DELETE | `/posts/{postId}` | Inloggad ägare |

## Snabbtest

```bash
URL=https://xxxx.execute-api.eu-north-1.amazonaws.com

curl -X POST $URL/auth/register -H 'Content-Type: application/json' \
  -d '{"username":"jesper","password":"Password123!"}'

TOKEN=$(curl -s -X POST $URL/auth/login -H 'Content-Type: application/json' \
  -d '{"username":"jesper","password":"Password123!"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')

curl -X POST $URL/posts -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"title":"Hej","content":"Mitt första inlägg"}'

curl "$URL/posts?username=jesper"
```
