# Mango Backend (Auth API)

Node.js + Express + MongoDB backend for login/signup.

## 1) Setup

1. Copy `.env.example` to `.env`
2. Fill:
   - `MONGODB_URI` with your real MongoDB Atlas URL
   - `JWT_SECRET` with a long random string

Example URI format:

`mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/myNewProjectDB?retryWrites=true&w=majority&appName=Cluster0`

## 2) Install and run

```bash
npm install
npm run dev
```

Server starts on:

`http://localhost:5000`

## 3) API Endpoints

### Signup

- **POST** `/api/auth/signup`
- Body:

```json
{
  "username": "muhammad",
  "email": "muhammad@example.com",
  "password": "12345678"
}
```

### Login

- **POST** `/api/auth/login`
- Body:

```json
{
  "userOrEmail": "muhammad@example.com",
  "password": "12345678"
}
```

### Health

- **GET** `/api/health`

