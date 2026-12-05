import { deflateSync } from "node:zlib";
import {
  CreateBucketCommand,
  HeadBucketCommand,
  PutBucketPolicyCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const S3_ENDPOINT = process.env.S3_ENDPOINT ?? "http://localhost:9000";
const S3_BUCKET = process.env.S3_BUCKET ?? "demoday";
const ASSET_BASE_URL =
  process.env.NEXT_PUBLIC_ASSET_BASE_URL ?? `${S3_ENDPOINT}/${S3_BUCKET}`;

const s3 = new S3Client({
  endpoint: S3_ENDPOINT,
  region: process.env.S3_REGION ?? "us-east-1",
  forcePathStyle: true, // MinIO는 path-style 접근
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY ?? "minioadmin",
    secretAccessKey: process.env.S3_SECRET_KEY ?? "minioadmin",
  },
});

// ───────────────────────────────────────────────────────────
// 최소 PNG 인코더 — 외부 의존성/네트워크 없이 그라데이션 이미지를 생성한다.
// (데모 시드용. 실제 서비스에서는 팀이 올린 실제 사진이 들어간다.)
// ───────────────────────────────────────────────────────────
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]!) & 0xff]! ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

type RGB = [number, number, number];

function makeGradientPng(width: number, height: number, top: RGB, bottom: RGB): Buffer {
  const raw = Buffer.alloc(height * (1 + width * 3));
  let p = 0;
  for (let y = 0; y < height; y++) {
    raw[p++] = 0; // 각 행의 필터 타입 (none)
    const t = y / Math.max(1, height - 1);
    const r = Math.round(top[0] + (bottom[0] - top[0]) * t);
    const g = Math.round(top[1] + (bottom[1] - top[1]) * t);
    const b = Math.round(top[2] + (bottom[2] - top[2]) * t);
    for (let x = 0; x < width; x++) {
      raw[p++] = r;
      raw[p++] = g;
      raw[p++] = b;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // color type: truecolor RGB
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    signature,
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", deflateSync(raw)),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
}

async function uploadPng(key: string, body: Buffer): Promise<string> {
  await s3.send(
    new PutObjectCommand({
      Bucket: S3_BUCKET,
      Key: key,
      Body: body,
      ContentType: "image/png",
    }),
  );
  return `${ASSET_BASE_URL}/${key}`;
}

async function ensurePublicBucket(): Promise<void> {
  try {
    await s3.send(new HeadBucketCommand({ Bucket: S3_BUCKET }));
  } catch {
    await s3.send(new CreateBucketCommand({ Bucket: S3_BUCKET }));
  }
  // 버킷을 public-read로 설정 → 브라우저가 URL로 직접 이미지 로드.
  // S3Mock은 서명 검증을 하지 않아 정책 없이도 public GET이 되지만,
  // MinIO/S3/R2 등 실제 스토리지로 바꿨을 때를 대비해 정책을 시도한다.
  // 정책 API를 지원하지 않는 백엔드(S3Mock 등)에서는 무시한다.
  try {
    await s3.send(
      new PutBucketPolicyCommand({
        Bucket: S3_BUCKET,
        Policy: JSON.stringify({
          Version: "2012-10-17",
          Statement: [
            {
              Effect: "Allow",
              Principal: { AWS: ["*"] },
              Action: ["s3:GetObject"],
              Resource: [`arn:aws:s3:::${S3_BUCKET}/*`],
            },
          ],
        }),
      }),
    );
  } catch {
    console.log("  (버킷 정책 미지원 백엔드 — public GET 기본 동작으로 진행)");
  }
}

type SeedProject = {
  slug: string;
  title: string;
  teamName: string;
  summary: string;
  description: string;
  track: string;
  generation: number;
  demoUrl?: string;
  githubUrl?: string;
  top: RGB;
  bottom: RGB;
};

const SEED_PROJECTS: SeedProject[] = [
  {
    slug: "momento",
    title: "Momento",
    teamName: "모멘토",
    summary: "순간을 기록하는 감성 일기 앱",
    description:
      "하루의 순간을 사진과 짧은 글로 기록하고, 月별 회고를 자동으로 모아주는 감성 일기 서비스입니다. 오프라인 우선 동기화와 위젯을 지원합니다.",
    track: "iOS",
    generation: 34,
    demoUrl: "https://example.com/momento",
    githubUrl: "https://github.com/example/momento",
    top: [99, 102, 241],
    bottom: [168, 85, 247],
  },
  {
    slug: "greenbite",
    title: "GreenBite",
    teamName: "그린바이트",
    summary: "유통기한 임박 식료품을 연결하는 커머스",
    description:
      "동네 가게의 유통기한 임박 상품을 할인가로 연결해 음식물 쓰레기를 줄이는 커머스 플랫폼입니다. 지도 기반 탐색과 예약 픽업을 제공합니다.",
    track: "Web",
    generation: 34,
    demoUrl: "https://example.com/greenbite",
    githubUrl: "https://github.com/example/greenbite",
    top: [16, 185, 129],
    bottom: [5, 150, 105],
  },
  {
    slug: "studybuddy",
    title: "StudyBuddy",
    teamName: "스터디버디",
    summary: "AI가 짝지어주는 실시간 스터디 매칭",
    description:
      "목표·시간대·수준을 입력하면 AI가 최적의 스터디 메이트를 매칭하고, 공동 타이머와 진도 트래킹으로 함께 공부를 지속하게 돕습니다.",
    track: "Android",
    generation: 34,
    githubUrl: "https://github.com/example/studybuddy",
    top: [59, 130, 246],
    bottom: [37, 99, 235],
  },
  {
    slug: "pennylog",
    title: "PennyLog",
    teamName: "페니로그",
    summary: "영수증 한 장으로 끝내는 가계부",
    description:
      "영수증을 촬영하면 품목을 자동 인식해 카테고리별로 분류하고, 주간 소비 리포트를 생성하는 개인 가계부 서비스입니다.",
    track: "Server",
    generation: 33,
    demoUrl: "https://example.com/pennylog",
    top: [244, 114, 182],
    bottom: [236, 72, 153],
  },
];

async function main() {
  console.log("▶ MinIO 버킷 준비 중...");
  await ensurePublicBucket();

  console.log("▶ 기존 Project 데이터 삭제...");
  await prisma.project.deleteMany();

  console.log("▶ 이미지 업로드 + 레코드 생성...");
  let order = 0;
  for (const p of SEED_PROJECTS) {
    const thumbnailUrl = await uploadPng(
      `projects/${p.slug}/thumb.png`,
      makeGradientPng(800, 600, p.top, p.bottom),
    );
    const imageUrls = await Promise.all([
      uploadPng(`projects/${p.slug}/1.png`, makeGradientPng(1200, 800, p.top, p.bottom)),
      uploadPng(`projects/${p.slug}/2.png`, makeGradientPng(1200, 800, p.bottom, p.top)),
    ]);

    await prisma.project.create({
      data: {
        title: p.title,
        teamName: p.teamName,
        summary: p.summary,
        description: p.description,
        thumbnailUrl,
        imageUrls,
        generation: p.generation,
        track: p.track,
        demoUrl: p.demoUrl ?? null,
        githubUrl: p.githubUrl ?? null,
        order: order++,
      },
    });
    console.log(`  ✓ ${p.title}`);
  }

  const count = await prisma.project.count();
  console.log(`✅ 시드 완료: ${count}개 프로젝트`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
