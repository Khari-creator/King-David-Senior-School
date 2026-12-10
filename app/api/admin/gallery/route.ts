import { NextRequest, NextResponse } from "next/server";

import { schools, type SchoolId } from "@/data/schools";
import { deletePublicBlob, getGalleryIndexPath, readPrivateJsonResult, writePrivateJson } from "@/lib/blob-content";
import { requireAdminSession } from "@/lib/custom-admin-request";
import type { GalleryItemRecord, GalleryCategory } from "@/lib/gallery-shared";

export const runtime = "nodejs";

function sortItems(items: GalleryItemRecord[]) {
  return [...items].sort((left, right) => {
    const featuredDelta = Number(Boolean(right.isFeatured)) - Number(Boolean(left.isFeatured));

    if (featuredDelta !== 0) {
      return featuredDelta;
    }

    const leftFeaturedOrder = left.featuredOrder ?? Number.MAX_SAFE_INTEGER;
    const rightFeaturedOrder = right.featuredOrder ?? Number.MAX_SAFE_INTEGER;

    if (leftFeaturedOrder !== rightFeaturedOrder) {
      return leftFeaturedOrder - rightFeaturedOrder;
    }

    const leftSortOrder = left.sortOrder ?? Number.MAX_SAFE_INTEGER;
    const rightSortOrder = right.sortOrder ?? Number.MAX_SAFE_INTEGER;

    if (leftSortOrder !== rightSortOrder) {
      return leftSortOrder - rightSortOrder;
    }

    return Date.parse(left.createdAt) - Date.parse(right.createdAt);
  });
}

function createSeedGalleryId(src: string, index: number) {
  const normalizedSrc = src
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

  return `seed-${index + 1}-${normalizedSrc || "gallery-item"}`;
}

function createSeedGalleryItems(schoolId: SchoolId): GalleryItemRecord[] {
  const now = new Date().toISOString();

  return sortItems(
    schools[schoolId].gallery.map((item, index) => ({
      id: createSeedGalleryId(item.src, index),
      schoolId,
      src: item.src,
      alt: item.alt,
      category: item.category,
      title: item.title,
      imagePath: null,
      isFeatured: Boolean(item.isFeatured),
      featuredOrder: item.isFeatured ? item.featuredOrder ?? index + 1 : undefined,
      sortOrder: item.sortOrder ?? index + 1,
      createdAt: now,
      updatedAt: now
    }))
  );
}

async function readManagedGalleryItems(schoolId: SchoolId) {
  const path = getGalleryIndexPath(schoolId);
  const storedItemsResult = await readPrivateJsonResult<GalleryItemRecord[]>(path, []);

  if (storedItemsResult.exists) {
    return sortItems(storedItemsResult.data);
  }

  const seededItems = createSeedGalleryItems(schoolId);
  await writePrivateJson(path, seededItems);
  return seededItems;
}

export async function GET(request: NextRequest) {
  try {
    const { response, schoolId } = requireAdminSession(request);

    if (response) {
      return response;
    }

    const items = await readManagedGalleryItems(schoolId);
    return NextResponse.json(items);
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Could not load gallery items."
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { response, schoolId } = requireAdminSession(request);

    if (response) {
      return response;
    }

    const body = (await request.json()) as {
      id?: string | null;
      title?: string;
      alt?: string;
      category?: GalleryCategory;
      imageUrl?: string;
      imagePath?: string | null;
      isFeatured?: boolean;
      featuredOrder?: number | null;
      sortOrder?: number | null;
    };

    const alt = body.alt?.trim() ?? "";
    const imageUrl = body.imageUrl?.trim() ?? "";

    if (!alt || !imageUrl || !body.category) {
      return NextResponse.json(
        {
          error: "Image, category, and description are required."
        },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const items = await readManagedGalleryItems(schoolId);
    const existingItem = body.id ? items.find((item) => item.id === body.id) : null;

    const nextItem: GalleryItemRecord = {
      id: existingItem?.id ?? crypto.randomUUID(),
      schoolId,
      src: imageUrl,
      alt,
      category: body.category,
      title: body.title?.trim() || undefined,
      imagePath: body.imagePath?.trim() || null,
      isFeatured: Boolean(body.isFeatured),
      featuredOrder: body.isFeatured ? body.featuredOrder ?? 1 : undefined,
      sortOrder: body.sortOrder ?? undefined,
      createdAt: existingItem?.createdAt ?? now,
      updatedAt: now
    };

    const updatedItems = sortItems(
      existingItem ? items.map((item) => (item.id === nextItem.id ? nextItem : item)) : [...items, nextItem]
    );

    await writePrivateJson(getGalleryIndexPath(schoolId), updatedItems);

    return NextResponse.json(nextItem);
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Could not save the gallery item."
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { response, schoolId } = requireAdminSession(request);

    if (response) {
      return response;
    }

    const id = request.nextUrl.searchParams.get("id")?.trim();

    if (!id) {
      return NextResponse.json(
        {
          error: "Gallery item id is required."
        },
        { status: 400 }
      );
    }

    const items = await readManagedGalleryItems(schoolId);
    const itemToDelete = items.find((item) => item.id === id);

    if (!itemToDelete) {
      return NextResponse.json(
        {
          error: "Gallery item not found."
        },
        { status: 404 }
      );
    }

    if (itemToDelete.imagePath) {
      await deletePublicBlob(itemToDelete.imagePath);
    }

    await writePrivateJson(
      getGalleryIndexPath(schoolId),
      items.filter((item) => item.id !== id)
    );

    return NextResponse.json({
      ok: true
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Could not delete the gallery item."
      },
      { status: 500 }
    );
  }
}
