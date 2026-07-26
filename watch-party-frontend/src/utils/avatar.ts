/**
 * Generates a deterministic avatar image URL from a seed string (e.g. username).
 * Uses DiceBear's public API so avatars stay consistent across renders without
 * requiring any backend/asset pipeline.
 */
export function getAvatarUrl(seed: string): string {
  return `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(seed)}&backgroundColor=6C63FF,8B5CF6,00E5FF`;
}
