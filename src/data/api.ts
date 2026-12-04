export const SANITY_URL = 'https://uuu6kw4j.api.sanity.io/v2026-09-30/data/query/production'

export const DRAWINGS_QUERY = '*[_type == "drawing"] | order(_createdAt desc)[0...5] { _id, name, "image": image.asset->url }'