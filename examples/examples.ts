import { AudionClient } from "../src";

async function main() {
  const apiKey = process.env.AUDION_API_KEY ?? "mk_test_your_api_key_here";

  if (!apiKey) {
    throw new Error("환경 변수 AUDION_API_KEY 가 필요합니다.");
  }

  const client = new AudionClient(apiKey);

  const flowName = process.env.AUDION_FLOW_NAME ?? "audion_vu";
  const inputUrl =
    process.env.AUDION_INPUT_URL ??
    "https://www.youtube.com/watch?v=w3HrpxtvHxs";

  console.log("[audion] 요청 시작");
  console.log("  flow     :", flowName);
  console.log("  inputUrl :", inputUrl);

  try {
    const res = await client.flow(flowName, "url", inputUrl);

    console.log("[audion] 응답 수신");
    console.log(JSON.stringify(res, null, 2));
  } catch (err) {
    console.error("[audion] 호출 중 오류 발생");
    console.error(err);
    process.exitCode = 1;
  }
}

void main();


