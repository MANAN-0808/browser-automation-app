/**
 * Resolves a dot/bracket path (e.g. "node1.items[0].name") against an object.
 */
function getByPath(root: unknown, path: string): unknown {
  const segments = path
    .replace(/\[(['"]?)([^[\]'"]+)\1\]/g, ".$2")
    .split(".")
    .filter(Boolean)

  if (segments.length === 0) return undefined

  let current: unknown = root
  for (const key of segments) {
    if (current === null || current === undefined || typeof current !== "object") {
      return undefined
    }
    if (!Object.hasOwn(current, key)) {
      return undefined
    }
    current = (current as Record<string, unknown>)[key]
  }

  return current
}

function formatValue(value: unknown): string {
  if (value === undefined || value === null) return ""
  if (typeof value === "object") return JSON.stringify(value)
  return String(value)
}

/**
 * Replaces `{{ path }}` placeholders in `text` with values looked up in `outputs`
 * (keyed by node ID). Missing/nullish values become `""`; objects become JSON.
 */
export function interpolate(
  text: string,
  outputs: Record<string, unknown>
): string {
  return text.replace(/\{\{([^}]+)\}\}/g, (_match, rawPath: string) => {
    const value = getByPath(outputs, rawPath.trim())
    return formatValue(value)
  })
}
