import { BlobNotFoundError, del, get, head, put } from "@vercel/blob";

import type { SchoolId } from "@/data/schools";

const PUBLIC_BLOB_TOKEN = process.env.BLOB_READ_WRITE_TOKEN?.trim() ?? "";
const CONTENT_BLOB_TOKEN = process.env.CONTENT_BLOB_READ_WRITE_TOKEN?.trim() ?? "";
const CONTENT_BLOB_ACCESS_MODE = resolveContentBlobAccessMode();

export type PrivateJsonReadResult<T> = {
  data: T;
  exists: boolean;
};

type ContentBlobAccessMode = "private" | "public";

function resolveContentBlobAccessMode(): ContentBlobAccessMode {
  const configuredMode = process.env.CONTENT_BLOB_ACCESS_MODE?.trim().toLowerCase();

  if (configuredMode === "public" || configuredMode === "private") {
    return configuredMode;
  }

  if (CONTENT_BLOB_TOKEN && CONTENT_BLOB_TOKEN === PUBLIC_BLOB_TOKEN) {
    return "public";
  }

  return "private";
}

function shouldRetryContentStoreWithPublicAccess(error: unknown) {
  return error instanceof Error && error.message.includes("Cannot use private access on a public store");
}

async function runContentStoreOperation<T>(
  operation: (access: ContentBlobAccessMode) => Promise<T>
): Promise<T> {
  try {
    return await operation(CONTENT_BLOB_ACCESS_MODE);
  } catch (error) {
    if (CONTENT_BLOB_ACCESS_MODE === "private" && shouldRetryContentStoreWithPublicAccess(error)) {
      return operation("public");
    }

    throw error;
  }
}

export function hasBlobImageStoreConfig() {
  return Boolean(PUBLIC_BLOB_TOKEN);
}

export function hasBlobContentStoreConfig() {
  return Boolean(CONTENT_BLOB_TOKEN);
}

export function getBlobStoreMissingConfigKeys() {
  const missingKeys: string[] = [];

  if (!PUBLIC_BLOB_TOKEN) {
    missingKeys.push("BLOB_READ_WRITE_TOKEN");
  }

  if (!CONTENT_BLOB_TOKEN) {
    missingKeys.push("CONTENT_BLOB_READ_WRITE_TOKEN");
  }

  return missingKeys;
}

export function getBlogIndexPath(schoolId: SchoolId) {
  return `${schoolId}/content/blog-posts.json`;
}

export function getSiteContentPath(schoolId: SchoolId) {
  return `${schoolId}/content/site-content.json`;
}

export function getGalleryIndexPath(schoolId: SchoolId) {
  return `${schoolId}/content/gallery-items.json`;
}

async function readPublicBlobFresh(pathname: string) {
  let metadata;

  try {
    metadata = await head(pathname, { token: CONTENT_BLOB_TOKEN });
  } catch (error) {
    if (error instanceof BlobNotFoundError) {
      return null;
    }

    throw error;
  }

  const url = new URL(metadata.url);
  url.searchParams.set("v", String(Date.now()));

  const response = await fetch(url.toString(), { cache: "no-store" });

  return {
    statusCode: response.status,
    stream: response.body
  };
}

export async function readPrivateJsonResult<T>(pathname: string, fallback: T): Promise<PrivateJsonReadResult<T>> {
  if (!hasBlobContentStoreConfig()) {
    return {
      data: fallback,
      exists: false
    };
  }

  let result;

  try {
    result = await runContentStoreOperation(async (access) => {
      if (access === "public") {
        return readPublicBlobFresh(pathname);
      }

      return get(pathname, {
        access,
        token: CONTENT_BLOB_TOKEN,
        useCache: false
      });
    });
  } catch (error) {
    console.error("Content store read failed", pathname, error);
    return {
      data: fallback,
      exists: false
    };
  }

  if (!result) {
    return {
      data: fallback,
      exists: false
    };
  }

  if (result.statusCode !== 200) {
    return {
      data: fallback,
      exists: true
    };
  }

  const text = await new Response(result.stream).text();

  if (!text.trim()) {
    return {
      data: fallback,
      exists: true
    };
  }

  try {
    return {
      data: JSON.parse(text) as T,
      exists: true
    };
  } catch {
    return {
      data: fallback,
      exists: true
    };
  }
}

export async function readPrivateJson<T>(pathname: string, fallback: T): Promise<T> {
  const result = await readPrivateJsonResult(pathname, fallback);
  return result.data;
}

export async function writePrivateJson(pathname: string, value: unknown) {
  if (!hasBlobContentStoreConfig()) {
    throw new Error("Vercel Blob content store is not configured.");
  }

  return runContentStoreOperation((access) =>
    put(pathname, JSON.stringify(value, null, 2), {
      access,
      token: CONTENT_BLOB_TOKEN,
      allowOverwrite: true,
      addRandomSuffix: false,
      cacheControlMaxAge: 60,
      contentType: "application/json"
    })
  );
}

export async function uploadPublicImage(pathname: string, body: File | Blob) {
  if (!hasBlobImageStoreConfig()) {
    throw new Error("Vercel Blob image store is not configured.");
  }

  return put(pathname, body, {
    access: "public",
    token: PUBLIC_BLOB_TOKEN,
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: body.type || undefined
  });
}

export async function deletePublicBlob(pathname: string) {
  if (!hasBlobImageStoreConfig()) {
    return;
  }

  await del(pathname, {
    token: PUBLIC_BLOB_TOKEN
  });
}
