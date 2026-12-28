/** Shared cache tag for every public Payload read. Hooks call `revalidateTag(CMS_CACHE_TAG, "max")`. */
export const CMS_CACHE_TAG = "cms"

/** Seconds. Public CMS reads are cached this long and invalidated on publish via the tag. */
export const CMS_CACHE_REVALIDATE = 3600
