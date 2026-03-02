import type { NextPage } from "next";
import { useState } from "react";
import { getHello, type HelloResponse } from "@/lib/api/client";

const Home: NextPage = () => {
  const [helloMessage, setHelloMessage] = useState<string | null>(null);
  const [loadingHello, setLoadingHello] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const callHello = async () => {
    setLoadingHello(true);
    setError(null);
    try {
      const data: HelloResponse = await getHello();
      setHelloMessage(data.message);
    } catch (e) {
      setError(e instanceof Error ? e.message : "unknown error");
      setHelloMessage(null);
    } finally {
      setLoadingHello(false);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        padding: "2rem",
        background:
          "radial-gradient(circle at top, #1e293b 0, #020617 45%, #000 100%)",
        color: "#e5e7eb",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>
        Next.js + Go + Docker
      </h1>
      <p style={{ fontSize: "1.1rem", opacity: 0.85, marginBottom: "1.5rem" }}>
        開発テンプレートへようこそ。
      </p>
      <section
        style={{
          marginBottom: "2rem",
          padding: "1rem 1.25rem",
          borderRadius: "0.75rem",
          border: "1px solid rgba(148, 163, 184, 0.35)",
          background:
            "linear-gradient(to bottom right, rgba(15,23,42,0.9), rgba(15,23,42,0.7))",
          width: "100%",
          maxWidth: "720px",
        }}
      >
        <h2 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>
          フロントエンド → /hello 通信デモ
        </h2>
        <p
          style={{
            fontSize: "0.95rem",
            opacity: 0.8,
            marginBottom: "0.75rem",
          }}
        >
          ボタンから <code style={{ fontSize: "0.9em" }}>/api/hello</code>{" "}
          にリクエストし、Next.js API 経由で Go バックエンドの{" "}
          <code style={{ fontSize: "0.9em" }}>/hello</code> を呼び出します。
        </p>
        <button
          type="button"
          onClick={callHello}
          disabled={loadingHello}
          style={{
            padding: "0.5rem 1.25rem",
            borderRadius: "999px",
            border: "1px solid rgba(34, 197, 94, 0.9)",
            background:
              "linear-gradient(to right, rgba(34,197,94,0.95), rgba(52,211,153,0.95))",
            color: "#052e16",
            fontSize: "0.95rem",
            fontWeight: 600,
            cursor: loadingHello ? "not-allowed" : "pointer",
            opacity: loadingHello ? 0.7 : 1,
            marginBottom: "0.75rem",
          }}
        >
          {loadingHello ? "呼び出し中..." : "/hello を呼び出す"}
        </button>
        {helloMessage && (
          <p
            style={{
              fontSize: "0.95rem",
              color: "#e5e7eb",
              marginBottom: "0.25rem",
            }}
          >
            <strong>/hello 応答:</strong>{" "}
            <code style={{ fontSize: "0.9em" }}>{helloMessage}</code>
          </p>
        )}
        {error && (
          <p
            style={{
              fontSize: "0.9rem",
              color: "#fecaca",
            }}
          >
            エラー: {error}
          </p>
        )}
      </section>
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1rem",
          width: "100%",
          maxWidth: "720px",
        }}
      >
        <div
          style={{
            borderRadius: "0.75rem",
            border: "1px solid rgba(148, 163, 184, 0.35)",
            padding: "1.25rem 1.5rem",
            background:
              "linear-gradient(to bottom right, rgba(15,23,42,0.9), rgba(15,23,42,0.7))",
          }}
        >
          <h2 style={{ fontSize: "1.1rem", marginBottom: "0.35rem" }}>
            Frontend
          </h2>
          <p style={{ fontSize: "0.95rem", opacity: 0.8 }}>
            `frontend` ディレクトリで Next.js アプリを開発します。
          </p>
        </div>
        <div
          style={{
            borderRadius: "0.75rem",
            border: "1px solid rgba(148, 163, 184, 0.35)",
            padding: "1.25rem 1.5rem",
            background:
              "linear-gradient(to bottom right, rgba(15,23,42,0.9), rgba(15,23,42,0.7))",
          }}
        >
          <h2 style={{ fontSize: "1.1rem", marginBottom: "0.35rem" }}>
            Backend
          </h2>
          <p style={{ fontSize: "0.95rem", opacity: 0.8 }}>
            `backend` では Go 製の API サーバーを実装します。
          </p>
        </div>
        <div
          style={{
            borderRadius: "0.75rem",
            border: "1px solid rgba(148, 163, 184, 0.35)",
            padding: "1.25rem 1.5rem",
            background:
              "linear-gradient(to bottom right, rgba(15,23,42,0.9), rgba(15,23,42,0.7))",
          }}
        >
          <h2 style={{ fontSize: "1.1rem", marginBottom: "0.35rem" }}>
            Docker
          </h2>
          <p style={{ fontSize: "0.95rem", opacity: 0.8 }}>
            ルートの `docker-compose.yml` から開発環境を一括起動できます。
          </p>
        </div>
      </section>
    </main>
  );
};

export default Home;

