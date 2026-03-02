# Next.js + Go + Docker 開発テンプレート

Next.js (TypeScript) フロントエンドと Go バックエンドを、Docker Compose でまとめて起動するための開発テンプレートです。

## 構成

- `frontend`: Next.js (TypeScript) アプリ
- `backend`: Go API サーバ
- `docker-compose.yml`: 開発用のコンテナ構成

## 前提

- Docker / Docker Compose
- （ローカル実行する場合のみ）Node.js 18+ / npm、Go 1.21+ など
- PostgreSQL はコンテナで自動起動します

## 初回セットアップ

```bash
git clone <このテンプレートのURL>
cd ai-dev
```

### 環境変数の設定

```bash
cp .env.example .env
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env.local
```

必要に応じて `.env` / `.env.local` の値を変更します。

## 開発（Docker Compose 利用）

```bash
cd /home/ryota/projects/ai-dev  # またはクローンしたディレクトリ

docker compose up --build
```

起動後の確認:

- フロントエンド: `http://localhost:3000/`
- サンプル API (Next.js 経由): `http://localhost:3000/api/hello`
- サンプル API (Go 直接): `http://localhost:8080/hello`
- PostgreSQL: ホストからは `localhost:5432`

停止:

```bash
docker compose down
```

## ローカル実行のみで開発したい場合

フロントエンド:

```bash
cd frontend
npm install
npm run dev
```

バックエンド:

```bash
cd backend
go run ./...
```

### Air を使った Go バックエンドのホットリロード開発

このテンプレートでは、Docker 経由で Go バックエンドに [Air](https://github.com/air-verse/air) を導入しています。

- `docker-compose.yml` の `backend` サービスは `air -c .air.toml` で起動します
- `./backend` ディレクトリをボリュームマウントしているため、ソースコードを変更すると自動でリビルド・再起動されます

使い方は通常どおり:

```bash
cd /home/ryota/projects/ai-dev
docker compose up --build   # または make up
```

ローカルで Air を直接使いたい場合は、WSL などの環境で以下を実行してください:

```bash
go install github.com/air-verse/air@latest

cd backend
air -c .air.toml
```

## 環境変数とレイヤーの責務

### ルート (`.env`)

- `COMPOSE_PROJECT_NAME`  
  Docker Compose のプロジェクト名。
- `POSTGRES_DB` / `POSTGRES_USER` / `POSTGRES_PASSWORD` / `POSTGRES_PORT`  
  PostgreSQL コンテナの基本設定。

### frontend

- `NEXT_PUBLIC_API_BASE_URL`  
  開発中はデフォルトで `http://localhost:8080` を想定（Go API の URL）。

`frontend/.env.example` を `.env.local` にコピーして利用してください。

### backend

- `PORT`  
  Go API サーバのポート番号（デフォルト `8080`）。
- `DATABASE_URL`  
  PostgreSQL への接続文字列（デフォルトで `postgres://app:app-password@db:5432/app?sslmode=disable`）。

`backend/.env.example` を `.env.local` にコピーして利用してください。

### レイヤーの責務の目安

- フロントエンド (Next.js ページ / コンポーネント)
  - UI 表示、ユーザー入力、API クライアント呼び出しのみを担当
- Next.js API (`/api/*`)
  - ブラウザからのリクエストを受け、Go バックエンドや外部サービスにプロキシする
  - Cookie / セッションなどブラウザに近い責務を担当
- Go バックエンド
  - ビジネスロジックと永続化(PostgreSQL 等)を担当
  - 認証トークンの検証やドメインロジックなどもここに集約する想定

## よくあるエラーと対処

- Docker デーモンに接続できない (`Cannot connect to the Docker daemon` など)  
  → Docker が起動しているか確認し、必要であれば `sudo service docker start` やユーザを `docker` グループに追加。

- ポート 3000 / 8080 が使用中  
  → `lsof -i:3000` / `lsof -i:8080` でプロセスを確認し停止するか、`docker-compose.yml` のポート番号を書き換える。

- TypeScript の型エラーで Next.js dev サーバが止まる  
  → エラーメッセージを基に該当ファイルを修正する。どうしても進めない場合は、一時的に `tsconfig.json` の `strict` を `false` にするなども可。

## 新しいプロジェクトとして使うとき

1. このテンプレートをクローン or コピー
2. `backend/go.mod` の `module` 名を、自分のリポジトリに合わせて変更
3. `frontend/.env.local`, `backend/.env.local` を `.env.example` から作成
4. 必要に応じて README をプロジェクト用に書き換え

