import { BaseAudionClient, type AudionClientOptions } from "./BaseAudionClient";
import type { FlowResponse } from "./model/FlowResponse";

export class AudionClient extends BaseAudionClient {
  /**
   * Constructor for AudionClient
   *
   * @param apiKey the API key for authentication (required)
   * @param baseUrl the base URL of the server (optional)
   * @param timeout the timeout in seconds (optional)
   */
  constructor(apiKey: string, baseUrl?: string | null, timeout?: number | null) {
    const options: AudionClientOptions = {};

    if (baseUrl != null) {
      options.baseUrl = baseUrl;
    }

    if (timeout != null) {
      options.timeoutMs = timeout * 1000;
    }

    super(apiKey, options);
  }

  /**
   * Execute a flow with the given parameters
   *
   * @param flow the flow to execute
   * @param inputType the type of input (file or url)
   * @param input the input data (file path, URL, or File/Blob)
   */
  public async flow(
    flow: string,
    inputType: "file" | "url",
    input: string | Blob | File,
  ): Promise<FlowResponse> {
    return this.flowInternal(flow, inputType, input);
  }

  /**
   * Get available flows from the server
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public async getFlows(): Promise<any> {
    return this.getFlowsInternal();
  }
}


