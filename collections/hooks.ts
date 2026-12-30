import { revalidatePath, revalidateTag } from "next/cache"
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionBeforeChangeHook,
  FieldHook,
  GlobalAfterChangeHook,
  TextField,
} from "payload"

import { normalizePath } from "@/lib/cms/paths"
import { CMS_CACHE_TAG } from "@/lib/cms/cache"
import { pathsToRevalidate, pathsToRevalidateOnDelete } from "@/lib/cms/revalidate-paths"

export const emptyToNull: FieldHook = ({ value }) => {
  if (value == null) return null
  if (typeof value !== "string") return value
  const trimmed = value.trim()
  return trimmed.length ? trimmed : null
}

export function nullableUniqueText(name: string, label: string): TextField {
  return {
    name,
    label,
    type: "text",
    unique: true,
    index: true,
    hooks: {
      beforeValidate: [emptyToNull],
    },
  }
}

export function pathFromSlug(prefix = ""): CollectionBeforeChangeHook {
  return ({ data }) => {
    if (!data) return data
    if (typeof data.path === "string") {
      const cleaned = data.path.trim()
      data.path = cleaned ? normalizePath(cleaned) : null
    } else if (data.path === "") {
      data.path = null
    }
    if (!data.path && typeof data.slug === "string" && data.slug.trim() && data._status === "published") {
      const slug = data.slug.trim()
      data.path = slug === "home" ? "/" : normalizePath(`${prefix}/${slug}`)
    }
    return data
  }
}

function safeRevalidate(path: string) {
  if (!path.startsWith("/")) return
  const normalized = normalizePath(path)
  try {
    revalidatePath(normalized)
    if (normalized === "/blog" || normalized.startsWith("/blog/")) revalidatePath("/blog")
    revalidatePath("/sitemap.xml")
  } catch (error) {
    console.error("[cms] revalidate failed", error)
  }
}

function safeRevalidateCMSTag() {
  try {
    revalidateTag(CMS_CACHE_TAG, "max")
  } catch (error) {
    console.error("[cms] revalidate tag failed", error)
  }
}

export const revalidatePublished: CollectionAfterChangeHook = ({ doc, previousDoc }) => {
  const paths = pathsToRevalidate(doc, previousDoc)
  for (const path of paths) safeRevalidate(path)
  if (paths.length) safeRevalidateCMSTag()
  return doc
}

export const revalidateDeleted: CollectionAfterDeleteHook = ({ doc }) => {
  const paths = pathsToRevalidateOnDelete(doc)
  for (const path of paths) safeRevalidate(path)
  if (paths.length) safeRevalidateCMSTag()
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = ({ doc }) => {
  try {
    revalidateTag(CMS_CACHE_TAG, "max")
    revalidatePath("/", "layout")
  } catch (error) {
    console.error("[cms] global revalidate failed", error)
  }
  return doc
}
