<div align="center">

  <!-- <img src="https://audion.magovoice.com/static/media/logo.10d2cf1b78c4088112afa09c702c5c2d.svg" width="200"> -->

  <h1>Audion JavaScript SDK</h1>

  <p><strong>음성 AI 구현의 복잡함을 없애고, 브라우저와 Node.js에서 손쉽게 통합하세요.</strong></p>

  <p>
    <a href="https://github.com/magovoice/audion-js-sdk/blob/main/LICENSE">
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

## Audion JavaScript SDK

## 특징

- **간편한 음성 AI 통합**: 몇 줄의 JavaScript/TypeScript 코드로 강력한 음성 AI 기능을 애플리케이션에 추가
- **브라우저 & Node.js 지원**: Web 환경과 서버 사이드 환경 모두에서 사용 가능
- **다양한 입력 지원**: URL 및 파일(브라우저의 `File`/`Blob`)을 통한 음성/비디오 처리
- **광범위한 파일 형식**: 주요 오디오 및 비디오 형식 지원
- **유연한 Flow 시스템**: 다양한 음성 AI 워크플로우 지원
- **간단한 API**: 직관적이고 사용하기 쉬운 JavaScript 인터페이스

## 요구사항

- Node.js 18+ 또는 `fetch`/`FormData`/`Blob` 을 기본 제공하는 환경
  - 브라우저: 최신 크롬, 사파리, 파이어폭스 등
  - Node.js: 18 이상 권장 (그 이하 버전은 `fetch` 폴리필 필요)
- Audion API 키 ([Audion 서비스 등록](https://audion.magovoice.com/signup) 필요)
  - 회원가입 후 API Key를 발급 받아야 합니다.

## 설치

npm을 사용하여 설치:

```bash
npm install audion-js-sdk
```

또는 yarn:

```bash
yarn add audion-js-sdk
```

또는 pnpm:

```bash
pnpm add audion-js-sdk
```

TypeScript 프로젝트에서도 바로 사용 가능합니다.  
(타입 정의가 함께 제공됩니다.)

## 빠른 시작

### 1. 클라이언트 초기화

ESM / TypeScript:

```ts
import { AudionClient } from "audion-js-sdk";

// API 키로 클라이언트 초기화
const client = new AudionClient("your-api-key-here");
```

CommonJS (Node.js):

```js
const { AudionClient } = require("audion-js-sdk");

const client = new AudionClient("your-api-key-here");
```

환경 변수 사용 예시 (Node.js):

```ts
import { AudionClient } from "audion-js-sdk";

const apiKey = process.env.AUDION_API_KEY ?? "mk_test_your_api_key_here";
const client = new AudionClient(apiKey);
```

### 2. URL 처리 (YouTube 등)

```ts
import { AudionClient } from "audion-js-sdk";

async function main() {
  const client = new AudionClient("your-api-key-here");

  const result = await client.flow(
    "audion_vu",              // flow 이름
    "url",                    // 입력 타입 ("file" | "url")
    "https://www.youtube.com/watch?v=your-video-id", // 처리할 URL
  );

  console.log(result);
}

main().catch(console.error);
```

### 3. 브라우저에서 파일 처리 (`File`/`Blob`)

```ts
import { AudionClient } from "audion-js-sdk";

const client = new AudionClient("your-api-key-here");

async function handleFileInput(event: Event) {
  const input = event.target as HTMLInputElement;

  if (!input.files || input.files.length === 0) return;

  const file = input.files[0]; // File 객체

  const result = await client.flow(
    "audion_vu",
    "file",
    file, // File 또는 Blob 전달
  );

  console.log("처리 결과:", result);
}
```

Node.js에서 로컬 파일을 직접 전송하려면 `Blob`/`FormData`를 지원하는 환경 구성이 필요합니다.  
가장 간단한 방법은 **URL 기반 입력**을 사용하는 것입니다(예: 미리 업로드된 파일 URL).

## API 문서

### AudionClient

Audion 서비스의 메인 클라이언트 클래스입니다.

#### 초기화

```ts
new AudionClient(
  apiKey: string,           // 필수: API 인증 키
  baseUrl?: string | null,  // 선택: 서버 기본 URL
  timeout?: number | null,  // 선택: 요청 타임아웃 (초)
);
```

**매개변수:**

- `apiKey` (`string`, 필수): Audion 서비스 인증을 위한 API 키
- `baseUrl` (`string | null`, 선택): 서버의 기본 URL
  - 기본값: `https://audion.magovoice.com/api-key/v1`
- `timeout` (`number | null`, 선택): 요청 타임아웃 (초 단위)
  - 내부에서는 ms 단위로 변환되어 사용되며, 기본값은 3600초 (1시간)

**예외:**

- `Error`: `apiKey`가 제공되지 않았거나 공백인 경우
- `Error`: 현재 환경에 `fetch` 가 없고, `AudionClientOptions.fetchFn` 이 제공되지 않은 경우

---

### 메서드

#### `flow(flow, inputType, input)`

지정된 플로우로 음성/비디오 처리를 실행합니다.

```ts
const result = await client.flow(
  flow: string,                 // 실행할 플로우 이름
  inputType: "file" | "url",    // 입력 타입
  input: string | Blob | File,  // 파일 또는 URL
);
```

**매개변수:**

- `flow` (`string`): 실행할 플로우의 이름
  - 현재 지원하는 플로우(예시):
    - `audion_vu`: Voice Understanding
    - `audion_vh`: Voice Highlight
  - Custom Flow 지원 가능 (email: contact@holamago.com)
- `inputType` (`"file" | "url"`):
  - `"url"`: YouTube 등 외부 URL
  - `"file"`: 브라우저의 `File`/`Blob` 또는 서버에서 처리 가능한 파일 입력
- `input` (`string | Blob | File`):
  - `inputType === "url"` 인 경우: 처리할 URL (문자열)
  - `inputType === "file"` 인 경우:
    - 브라우저: `<input type="file">`에서 얻은 `File` 또는 임의의 `Blob`
    - 그 외 환경: 파일을 식별할 수 있는 문자열(환경에 맞게 처리)

**반환값:**

- `Promise<FlowResponse>`: 처리 결과를 포함하는 JSON 응답

**예외:**

- `Error`: `flow` 가 비어 있거나 공백 문자열인 경우
- `Error`: `inputType` 이 `"file"` 또는 `"url"` 이 아닌 경우
- `Error`: HTTP 요청 실패 시 (상태 코드와 메시지가 포함된 에러 발생)

---

#### `getFlows()`

서버에서 사용 가능한 플로우 목록을 조회합니다.

```ts
const flows = await client.getFlows();
```

**반환값:**

- `Promise<any>`: 서버가 반환하는 플로우 정보 목록

---

### 타입 정의 (TypeScript)

SDK는 타입 정의를 내장하고 있으며, 다음과 같은 타입을 제공합니다:

```ts
import type { FlowResponse, FlowContent } from "audion-js-sdk";
```

`FlowResponse` 구조는 서버 응답 스키마에 따라 정의되어 있으며, 플로우 결과를 타입 안전하게 다룰 수 있도록 도와줍니다.

## 지원 파일 형식

### 오디오 형식

- `.wav` - WAV (Waveform Audio File Format)
- `.mp3` - MP3 (MPEG-1 Audio Layer III)
- `.m4a` - M4A (MPEG-4 Audio)
- `.ogg` - OGG (Ogg Vorbis)
- `.flac` - FLAC (Free Lossless Audio Codec)
- `.aac` - AAC (Advanced Audio Coding)
- `.wma` - WMA (Windows Media Audio)
- `.m4b`, `.m4p`, `.m4r`, `.m4v` - 기타 MPEG-4 오디오 형식

### 비디오 형식

- `.mp4` - MP4 (MPEG-4 Part 14)
- `.mov` - MOV (QuickTime File Format)
- `.avi` - AVI (Audio Video Interleave)
- `.mkv` - MKV (Matroska Video)
- `.webm` - WebM
- `.wmv` - WMV (Windows Media Video)
- `.flv` - FLV (Flash Video)
- `.mpeg`, `.mpg` - MPEG (Moving Picture Experts Group)

## 사용 예제

### Node.js 예제 (URL 기반)

```ts
import { AudionClient } from "audion-js-sdk";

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
```

### 브라우저 예제 (파일 업로드)

```ts
import { AudionClient } from "audion-js-sdk";

const client = new AudionClient("your-api-key-here");

async function run() {
  const input = document.querySelector(
    'input[type="file"]',
  ) as HTMLInputElement | null;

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

## 라이선스

이 프로젝트는 [Apache License 2.0](LICENSE) 하에 라이선스됩니다.

## 지원

- **문서**: [Audion 공식 문서](https://audion.magovoice.com)
- **이슈**: [GitHub Issues](https://github.com/holamago/audion-js-sdk/issues)
- **이메일**: contact@holamago.com

## 버전 히스토리

- **v0.1.0**: 초기 JavaScript SDK 릴리스
  - 기본 Flow API 지원
  - URL 및 파일 입력 지원 (`File`/`Blob`)
  - 다중 오디오/비디오 형식 지원

<div align="center">
  <p>Made by <a href="https://magovoice.com">MAGO</a></p>
</div>