// lib/file-utils.ts

// Convert a File into a data URL (base64) that the AI SDK accepts
export function fileToDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Only allow images (and small size) for the demo
export function isValidFile(file: File): { ok: boolean; error?: string } {
  const maxSize = 5 * 1024 * 1024; // 5 MB
  if (!file.type.startsWith("image/")) {
    return { ok: false, error: "Only images are supported." };
  }
  if (file.size > maxSize) {
    return { ok: false, error: "Image must be under 5 MB." };
  }
  return { ok: true };
}
