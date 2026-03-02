# アーキテクチャ概要

このテンプレートは、Next.js フロントエンドと Go バックエンドを Docker Compose で束ね、将来的に PostgreSQL を追加しやすい構成になっています。

## レイヤー構成

- **Frontend (Next.js)**
  - 入口: `frontend/pages`
  - API クライアント: `frontend/lib/api`
  - 役割: UI、ユーザー入力、Next.js API の呼び出し

- **Next.js API**
  - 入口: `frontend/pages/api`
  - 例: `frontend/pages/api/go/ping.ts`
  - 役割: ブラウザからのリクエストを受け、Go バックエンドや外部サービスにプロキシする

- **Go Backend**
  - エントリーポイント: `backend/cmd/api/main.go`
  - HTTP サーバ: `backend/internal/server`
  - 将来のユースケース層: `backend/internal/usecase`（スケルトン）
  - 将来の永続化層: `backend/internal/store/postgres`（スケルトン）

- **Database (PostgreSQL)**
  - Docker サービス名: `db`
  - マイグレーション: `backend/migrations` 配下に配置

## 依存関係の方向

```text
Frontend (pages, components)
  ↓  呼び出し
Next.js API (/api/*)
  ↓  HTTP 経由
Go Backend (cmd/api → internal/server → internal/usecase → internal/store)
  ↓  コネクション
PostgreSQL (db)
```

## 典型的なフロー

1. ブラウザから `GET /` にアクセス → Next.js の `pages/index.tsx` が描画される
2. ボタン操作で `GET /api/hello` を呼び出す
3. `pages/api/hello.ts` が Go バックエンド (`http://backend:8080/hello`) にプロキシ
4. Go バックエンドが `{"message":"hello"}` を返し、Next.js API がそのままブラウザに返却

## 現在の主要 API 一覧

### Next.js API

- `GET /api/hello`  
  - 説明: Go バックエンドの `/hello` にプロキシし、シンプルなメッセージを返す

### Go Backend

- `GET /hello`  
  - 説明: `{"message":"hello"}` 形式のレスポンスを返す

## 拡張の指針

- 新しい UI ページ: `frontend/pages` に追加
- フロントからの呼び出しロジック: `frontend/lib/api` に API クライアント関数を追加
- 新しい Go エンドポイント:
  - ルーティング: `backend/internal/server` に登録
  - ビジネスロジック: `backend/internal/usecase` に追加
  - DB アクセス: `backend/internal/store/postgres` に実装
- 新しい DB マイグレーション: `backend/migrations` にファイルを追加

