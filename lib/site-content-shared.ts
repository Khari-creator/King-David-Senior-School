export type SiteContentFieldKind = "text" | "longtext" | "image";

export type SiteContentField = {
  path: string;
  label: string;
  group: string;
  kind: SiteContentFieldKind;
  base: string;
};

export type SiteContentOverrides = Record<string, string>;

const EXCLUDED_KEYS = new Set([
  "id",
  "icon",
  "theme",
  "domains",
  "siteUrl",
  "category",
  "heroImageFit",
  "heroImagePosition",
  "href",
  "ctaHref",
  "gallery",
  "shortName",
  "logo"
]);

const IMAGE_PATTERN = /\.(jpe?g|png|webp|svg|gif|avif)(\?.*)?$/i;

export function humanize(segment: string) {
  return segment
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]/g, " ")
    .replace(/^\w/, (character) => character.toUpperCase());
}

export function flattenContent(value: unknown, prefix: string, output: Record<string, string> = {}) {
  if (typeof value === "string") {
    output[prefix] = value;
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => flattenContent(item, `${prefix}.${index}`, output));
  } else if (value && typeof value === "object") {
    Object.entries(value as Record<string, unknown>).forEach(([key, child]) => {
      if (!EXCLUDED_KEYS.has(key)) {
        flattenContent(child, prefix ? `${prefix}.${key}` : key, output);
      }
    });
  }

  return output;
}

export function describeFields(flat: Record<string, string>): SiteContentField[] {
  return Object.entries(flat).map(([path, base]) => {
    const segments = path.split(".");
    const [root, ...rest] = segments;
    const labelParts = rest.map((segment) => (/^\d+$/.test(segment) ? `#${Number(segment) + 1}` : humanize(segment)));
    const kind: SiteContentFieldKind = IMAGE_PATTERN.test(base)
      ? "image"
      : base.length > 80
        ? "longtext"
        : "text";

    return {
      path,
      label: labelParts.join(" › "),
      group: `${humanize(root)} › ${humanize(rest[0] ?? "")}${root === "academics" && rest[1] ? ` ${Number(rest[1]) + 1}` : ""}`,
      kind,
      base
    };
  });
}

export function applyOverrides<T>(base: T, overrides: SiteContentOverrides, prefix: string): T {
  const clone = structuredClone(base) as unknown;

  for (const [path, value] of Object.entries(overrides)) {
    if (typeof value !== "string" || !path.startsWith(`${prefix}.`)) {
      continue;
    }

    const segments = path.slice(prefix.length + 1).split(".");
    let cursor = clone as Record<string, unknown>;

    for (let index = 0; index < segments.length - 1; index += 1) {
      const next = cursor?.[segments[index]];

      if (next === undefined || next === null || typeof next !== "object") {
        cursor = undefined as unknown as Record<string, unknown>;
        break;
      }

      cursor = next as Record<string, unknown>;
    }

    const last = segments[segments.length - 1];

    if (cursor && typeof cursor[last] === "string") {
      cursor[last] = value;
    }
  }

  return clone as T;
}
