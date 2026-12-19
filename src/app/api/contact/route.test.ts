import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

/**
 * Tes untuk POST /api/contact — validasi input, honeypot, rate limiting,
 * dan pemilihan provider email (Resend > Formspree > "belum terhubung").
 */

const EMAIL_PROPS = [
  "RESEND_API_KEY",
  "CONTACT_TO_EMAIL",
  "CONTACT_FROM_EMAIL",
  "FORMSPREE_ENDPOINT",
] as const;

let savedEnv: Record<string, string | undefined>;

function makeRequest(body: unknown, ip: string): Request {
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const validPayload = {
  name: "Budi Santoso",
  email: "budi@example.com",
  message: "Halo, saya ingin berdiskusi tentang proyek Anda.",
  lang: "id",
};

// IP unik per tes agar batas rate-limit in-memory tidak saling mengganggu.
let ipCounter = 0;
function nextIp(): string {
  ipCounter += 1;
  return `10.0.${Math.floor(ipCounter / 250)}.${ipCounter % 250}`;
}

beforeEach(() => {
  savedEnv = {};
  for (const key of EMAIL_PROPS) {
    savedEnv[key] = process.env[key];
    delete process.env[key];
  }
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  for (const key of EMAIL_PROPS) {
    if (savedEnv[key] === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = savedEnv[key];
    }
  }
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("validasi input", () => {
  it("menolak JSON yang tidak valid dengan 400", async () => {
    const res = await POST(makeRequest("{bukan json", nextIp()));
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.ok).toBe(false);
    expect(data.error).toContain("JSON");
  });

  it("menolak body yang bukan objek (array) dengan 400", async () => {
    const res = await POST(makeRequest("[]", nextIp()));
    expect(res.status).toBe(400);
  });

  it("menolak nama yang terlalu pendek dengan 400", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, name: "B" }, nextIp())
    );
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toContain("Nama");
  });

  it("menolak email tidak valid dengan 400", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, email: "budi@example" }, nextIp())
    );
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toContain("email");
  });

  it("menolak pesan yang terlalu pendek dengan 400", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, message: "pendek" }, nextIp())
    );
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toContain("Pesan");
  });

  it("menolak body melebihi 16 KB dengan 413", async () => {
    const huge = { name: "Budi", email: "budi@example.com", message: "a".repeat(17_000) };
    const res = await POST(makeRequest(huge, nextIp()));
    expect(res.status).toBe(413);
  });

  it("mengembalikan pesan error dalam bahasa Inggris saat lang=en", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, lang: "en", email: "salah" }, nextIp())
    );
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toMatch(/email address/i);
  });
});

describe("honeypot anti-spam", () => {
  it("menerima submissions bot (field company terisi) tanpa meneruskan ke provider", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    process.env.FORMSPREE_ENDPOINT = "https://formspree.io/f/test123";

    const res = await POST(
      makeRequest({ ...validPayload, company: "SpamBot Inc" }, nextIp())
    );

    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toEqual({ ok: true, mode: "filtered" });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("provider email", () => {
  it("mengembalikan 503 'belum terhubung' saat tidak ada provider konfigurasi", async () => {
    const res = await POST(makeRequest(validPayload, nextIp()));
    expect(res.status).toBe(503);
    const data = await res.json();
    expect(data.ok).toBe(false);
    expect(data.mode).toBe("local");
  });

  it("meneruskan pesan ke Formspree dan mengembalikan 200", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    process.env.FORMSPREE_ENDPOINT = "https://formspree.io/f/test123";

    const res = await POST(makeRequest(validPayload, nextIp()));

    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toEqual({ ok: true, mode: "formspree" });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [
      string,
      RequestInit,
    ];
    expect(url).toBe("https://formspree.io/f/test123");
    const body = JSON.parse(String(init.body)) as Record<string, string>;
    expect(body.name).toBe("Budi Santoso");
    expect(body.email).toBe("budi@example.com");
  });

  it("membersihkan newline pada nama sebelum diteruskan (anti header injection)", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    process.env.FORMSPREE_ENDPOINT = "https://formspree.io/f/test123";

    const res = await POST(
      makeRequest({ ...validPayload, name: "Budi\nSantoso" }, nextIp())
    );

    expect(res.status).toBe(200);
    const [, init] = fetchMock.mock.calls[0] as unknown as [
      string,
      RequestInit,
    ];
    const body = JSON.parse(String(init.body)) as Record<string, string>;
    expect(body.name).toBe("Budi Santoso");
    expect(body._subject).not.toContain("\n");
  });

  it("mengembalikan 502 saat Formspree gagal", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response("{}", { status: 500 }));
    vi.stubGlobal("fetch", fetchMock);
    process.env.FORMSPREE_ENDPOINT = "https://formspree.io/f/test123";

    const res = await POST(makeRequest(validPayload, nextIp()));
    expect(res.status).toBe(502);
  });

  it("mengutamakan Resend daripada Formspree saat keduanya konfigurasi", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    process.env.FORMSPREE_ENDPOINT = "https://formspree.io/f/test123";
    process.env.RESEND_API_KEY = "re_test";
    process.env.CONTACT_TO_EMAIL = "tujuan@example.com";

    const res = await POST(makeRequest(validPayload, nextIp()));

    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toEqual({ ok: true, mode: "resend" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url] = fetchMock.mock.calls[0] as unknown as [string];
    expect(url).toBe("https://api.resend.com/emails");
  });

  it("mengembalikan 502 saat Resend gagal", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response("{}", { status: 401 }));
    vi.stubGlobal("fetch", fetchMock);
    process.env.RESEND_API_KEY = "re_test";
    process.env.CONTACT_TO_EMAIL = "tujuan@example.com";

    const res = await POST(makeRequest(validPayload, nextIp()));
    expect(res.status).toBe(502);
  });
});

describe("rate limiting", () => {
  it("mengizinkan 8 permintaan lalu menolak yang ke-9 dengan 429 + Retry-After", async () => {
    const ip = "9.9.9.9";

    // 8 permintaan pertama lolos (lalu ditolak 503 karena tanpa provider).
    for (let i = 0; i < 8; i += 1) {
      const res = await POST(makeRequest(validPayload, ip));
      expect(res.status).not.toBe(429);
    }

    const res = await POST(makeRequest(validPayload, ip));
    expect(res.status).toBe(429);
    expect(res.headers.get("Retry-After")).toBeTruthy();
    const data = await res.json();
    expect(data.error).toContain("banyak permintaan");
  });

  it("IP berbeda tidak terkena batas IP lain", async () => {
    const res = await POST(makeRequest(validPayload, "8.8.8.8"));
    expect(res.status).not.toBe(429);
  });
});