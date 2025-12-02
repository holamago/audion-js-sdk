<div align="center">

  <!-- <img src="https://audion.magovoice.com/static/media/logo.10d2cf1b78c4088112afa09c702c5c2d.svg" width="200"> -->

  <h1>Audion JavaScript SDK</h1>

  <p><strong>음성 AI 구현의 복잡함을 없애고, 비즈니스 가능성을 확장하세요.</strong></p>

  <p>
    <a href="https://github.com/magovoice/audion/blob/main/LICENSE">
      <img src="https://img.shields.io/badge/License-Apache%202.0-blue.svg" alt="License">
    </a>
    <a href="https://nodejs.org/">
      <img src="https://img.shields.io/badge/node-18%2B-brightgreen.svg" alt="Node version">
    </a>
    <a href="https://www.typescriptlang.org/">
      <img src="https://img.shields.io/badge/TypeScript-ready-3178c6.svg" alt="TypeScript ready">
    </a>
  </p>

</div>

## 목차

- [요구사항](#요구사항)
- [설치](#설치)
- [빠른 시작](#빠른-시작)
- [API 문서](#api-문서)
- [사용 예제](#사용-예제)
- [라이선스](#라이선스)
- [지원](#지원)
- [버전 히스토리](#버전-히스토리)

## 요구사항

- Node.js 18+ 또는 `fetch`/`FormData`를 기본 제공하는 환경
  - 브라우저: 최신 크롬, 사파리, 파이어폭스 등
  - Node.js: 18 이상 권장 (그 이하 버전은 `fetch` 폴리필 필요)
- API 키 ([Audion 서비스 등록](https://audion.magovoice.com/signup) 필요)
  - 회원가입 후 API Key 발급 받아야 합니다.

## 설치

### 의존성 추가 (권장)

**npm**

```bash
npm install audion
```

**yarn**

```bash
yarn add audion
```

**pnpm**

```bash
pnpm add audion
```

TypeScript 프로젝트에서도 바로 사용 가능합니다. (타입 정의가 함께 제공됩니다.)

### 소스에서 빌드

```bash
git clone https://github.com/holamago/audion-js-sdk.git
cd audion-js-sdk
npm install
npm run build
```

## 빠른 시작

### 1. 클라이언트 초기화

```ts
import { AudionClient } from "audion";

// API 키로 클라이언트 초기화
const client = new AudionClient("your-api-key-here");
```

**CommonJS (Node.js)**

```js
const { AudionClient } = require("audion");

const client = new AudionClient("your-api-key-here");
```

### 2. 로컬 파일 처리

**브라우저**

```ts
import { AudionClient } from "audion";

const client = new AudionClient("your-api-key-here");

// 브라우저에서 파일 입력 처리
async function handleFileInput(event: Event) {
  const input = event.target as HTMLInputElement;
  
  if (!input.files || input.files.length === 0) return;
  
  const file = input.files[0];
  
  const result = await client.flow(
    "audion_vu",
    "file",
    file
  );
  
  console.log("처리 결과:", result);
}
```

### 3. URL 처리

```ts
// YouTube URL 처리
const result = await client.flow(
  "audion_vu",
  "url",
  "https://www.youtube.com/watch?v=your-video-id"
);

console.log(result);
```

## API 문서

### AudionClient

Audion 서비스의 메인 클라이언트 클래스입니다.

#### 생성자

```ts
// 기본 생성자
new AudionClient(apiKey: string)

// 커스텀 URL과 함께
new AudionClient(apiKey: string, baseUrl: string)

// 모든 옵션과 함께
new AudionClient(apiKey: string, baseUrl: string, timeout: number)
```

**매개변수:**

- `apiKey` (`string`, 필수): Audion 서비스 인증을 위한 API 키
- `baseUrl` (`string`, 선택): 서버의 기본 URL. 기본값: `https://audion.magovoice.com/api-key/v1`
- `timeout` (`number`, 선택): HTTP 요청 타임아웃(초). 기본값: 3600초 (1시간)

**예외:**

- `Error`: `apiKey`가 제공되지 않았거나 공백인 경우
- `Error`: 현재 환경에 `fetch`가 없고, `AudionClientOptions.fetchFn`이 제공되지 않은 경우

### 메서드

#### `flow(flow, inputType, input)`

지정된 플로우로 음성/비디오 처리를 실행합니다.

```ts
flow(flow: string, inputType: "file" | "url", input: string | File): Promise<FlowResponse>
```

**매개변수:**

- `flow` (`string`): 실행할 플로우의 이름
  - 현재 지원하는 플로우:
    - `audion_vu`: Voice Understanding
    - `audion_vh`: Voice Highlight
  - Custom Flow 지원 가능 (email: contact@holamago.com)
- `inputType` (`string`): 입력 타입. `file` 또는 `url`
- `input` (`string | File`): 처리할 파일 또는 URL
  - `inputType === "url"`: 처리할 URL (문자열)
  - `inputType === "file"`: 브라우저의 `File` 객체 (`<input type="file">`에서 선택한 파일)

**반환값:**

- `Promise<FlowResponse>`: 처리 결과를 포함하는 응답

**예외:**

- `Error`: `flow`가 비어 있거나 공백 문자열인 경우
- `Error`: `inputType`이 `"file"` 또는 `"url"`이 아닌 경우
- `Error`: HTTP 요청 실패 시

## 사용 예제

### 호출 예시

**Node.js에서 URL 기반 처리**

```ts
import { AudionClient } from "audion";

async function main() {
  const apiKey = process.env.AUDION_API_KEY ?? "mk_test_your_api_key_here";
  
  if (!apiKey) {
    throw new Error("환경 변수 AUDION_API_KEY가 필요합니다.");
  }
  
  const client = new AudionClient(apiKey);
  
  const result = await client.flow(
    "audion_vu",
    "url",
    "https://www.youtube.com/watch?v=w3HrpxtvHxs"
  );
  
  console.log("[audion] 응답 수신");
  console.log(JSON.stringify(result, null, 2));
}

main().catch(console.error);
```

**브라우저에서 파일 업로드**

```ts
import { AudionClient } from "audion";

const client = new AudionClient("your-api-key-here");

async function run() {
  const input = document.querySelector('input[type="file"]') as HTMLInputElement | null;
  
  if (!input || !input.files || input.files.length === 0) {
    console.error("파일을 선택해 주세요.");
    return;
  }
  
  const file = input.files[0];
  
  try {
    const result = await client.flow("audion_vu", "file", file);
    console.log("처리 결과:", result);
  } catch (e) {
    console.error("처리 오류:", e);
  }
}
```

자세한 예제 코드는 [Audion JavaScript SDK 저장소의 examples](https://github.com/holamago/audion-js-sdk/tree/main/examples)를 참고하세요.

## 라이선스

이 프로젝트는 [Apache License 2.0](LICENSE) 하에 라이선스됩니다.

## 지원

- **홈페이지**: [Audion](https://audion.magovoice.com)
- **이슈**: [GitHub Issues](https://github.com/holamago/audion-js-sdk/issues)
- **이메일**: contact@holamago.com

## 버전 히스토리

- **v0.1.0**: 초기 릴리스
  - 기본 flow API 지원
  - 파일 및 URL 입력 지원
  - 다중 오디오/비디오 형식 지원
  - TypeScript 타입 정의 포함
  - 브라우저 및 Node.js 환경 지원

<div align="center">
  <p>Made by <a href="https://magovoice.com">MAGO</a></p>
</div>
