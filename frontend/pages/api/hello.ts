import type { NextApiRequest, NextApiResponse } from "next";

type HelloResponse = {
  message: string;
};

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse<HelloResponse | { error: string }>
) {
  const baseUrl =
    process.env.GO_API_BASE_URL ??
    process.env.NEXT_PUBLIC_API_BASE_URL ??
    "http://backend:8080";

  try {
    const upstream = await fetch(`${baseUrl}/hello`);
    if (!upstream.ok) {
      res
        .status(502)
        .json({ error: `upstream error: HTTP ${upstream.status}` } as any);
      return;
    }
    const data = (await upstream.json()) as HelloResponse;
    res.status(200).json(data);
  } catch (e) {
    res
      .status(500)
      .json({ error: e instanceof Error ? e.message : "unknown error" } as any);
  }
}

