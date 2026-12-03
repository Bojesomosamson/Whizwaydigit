/**
 * Cloudinary media URL helpers for automatic WebP/AVIF negotiation,
 * quality tuning, responsive sizing, and zero-video-preload poster frames.
 */

export function optimizeCloudinaryImage(url: string, width = 900): string {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) {
    return url;
  }

  const marker = '/image/upload/';
  const idx = url.indexOf(marker);
  if (idx === -1) return url;

  const prefix = url.slice(0, idx + marker.length);
  const rest = url.slice(idx + marker.length);

  // Skip if transformation params are already injected (e.g. f_auto, q_auto, w_...)
  if (/^(f_|q_|w_|c_|ar_)/.test(rest)) {
    return url;
  }

  return `${prefix}f_auto,q_auto,w_${width}/${rest}`;
}

export function cloudinaryVideoPoster(videoUrl: string, width = 520): string {
  if (!videoUrl || !videoUrl.includes('res.cloudinary.com') || !videoUrl.includes('/video/upload/')) {
    return '';
  }

  const marker = '/video/upload/';
  const idx = videoUrl.indexOf(marker);
  if (idx === -1) return '';

  const prefix = videoUrl.slice(0, idx + marker.length);
  const rest = videoUrl.slice(idx + marker.length).replace(/\.(mp4|mov|webm)(\?.*)?$/i, '.jpg');

  return `${prefix}so_0.5,f_auto,q_auto,w_${width}/${rest}`;
}
