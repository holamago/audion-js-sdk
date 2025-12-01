import type { FlowResponse } from "./model/FlowResponse";

export interface AudionClientOptions {

  baseUrl?: string;

  timeoutMs?: number;

  fetchFn?: typeof fetch;
}

export class BaseAudionClient {
  protected readonly apiKey: string;
  protected readonly baseUrl: string;
  protected readonly timeoutMs: number;
  protected readonly fetchFn: typeof fetch;

  constructor(apiKey: string, options: AudionClientOptions = {}) {
    if (!apiKey || apiKey.trim().length === 0) {
      throw new Error("api_key is required");
    }

    this.apiKey = apiKey.trim();

    this.baseUrl =
      options.baseUrl ?? "https://audion.magovoice.com/api-key/v1";

    this.timeoutMs = options.timeoutMs ?? 3600 * 1000;

    this.fetchFn = options.fetchFn ?? (globalThis.fetch as typeof fetch);

    if (!this.fetchFn) {
      throw new Error(
        "fetch is not available in this environment. Please provide fetchFn in AudionClientOptions.",
      );
    }
  }

  protected async request<T>(
    path: string,
    init: RequestInit & { timeoutMs?: number } = {},
  ): Promise<T> {
    const url =
      this.baseUrl.replace(/\/+$/, "") + "/" + path.replace(/^\/+/, "");

    const controller = new AbortController();
    const timeout = init.timeoutMs ?? this.timeoutMs;
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const resp = await this.fetchFn(url, {
        ...init,
        signal: controller.signal,
        headers: {
          ...(init.headers ?? {}),
          Authorization: `Audion ${this.apiKey}`,
        },
      });

      if (!resp.ok) {
        const text = await resp.text().catch(() => "");
        throw new Error(
          `Audion API request failed with status ${resp.status}: ${
            text || resp.statusText
          }`,
        );
      }

      return (await resp.json()) as T;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  protected async flowInternal(
    flow: string,
    inputType: "file" | "url",
    input: string | Blob | File,
  ): Promise<FlowResponse> {
    if (!flow || !flow.trim()) {
      throw new Error("flow is required");
    }

    if (inputType !== "file" && inputType !== "url") {
      throw new Error("inputType must be 'file' or 'url'");
    }

    const path = "/flow";

    if (inputType === "url") {
      const body = new URLSearchParams();
      body.set("flow", flow);
      body.set("input_type", inputType);
      body.set("input", String(input));

      return this.request<FlowResponse>(path, {
        method: "POST",
        body,
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
      });
    }

    const form = new FormData();
    form.set("flow", flow);
    form.set("input_type", inputType);
    form.set("input", typeof input === "string" ? input : "file");

    if (input instanceof Blob) {
      form.set("file", input, (input as File).name ?? "file");
    } else {
      form.set("file", input);
    }

    return this.request<FlowResponse>(path, {
      method: "POST",
      body: form,
    });
  }

  protected async getFlowsInternal(): Promise<any> {
    return this.request("/flow", {
      method: "GET",
    });
  }
}


