// Importing photos: decode, fix rotation, shrink to at most 1800px on the long side and re-save as JPEG,
// so a 12 MB phone photo becomes a few hundred KB. All in the browser.

export const MAX_EDGE = 1800;
export const MAX_BYTES = 40 * 1024 * 1024; // refuse anything bigger than this outright

const isHeic = (f: File) => /\.(heic|heif)$/i.test(f.name) || /image\/hei[cf]/i.test(f.type);

const decode = async (blob: Blob): Promise<ImageBitmap | HTMLImageElement> => {
  try {
    return await createImageBitmap(blob, { imageOrientation: "from-image" } as ImageBitmapOptions);
  } catch {
    // Older Safari: fall back to an <img>, which also understands HEIC on Apple devices.
    const url = URL.createObjectURL(blob);
    try {
      const img = new Image();
      img.decoding = "async";
      img.src = url;
      await img.decode();
      return img;
    } finally { URL.revokeObjectURL(url); }
  }
};

export interface Imported { blob: Blob; w: number; h: number }

export class ImportError extends Error {}

export const importPhoto = async (file: Blob & { name?: string }): Promise<Imported> => {
  const f = file as File;
  if (file.size > MAX_BYTES) throw new ImportError(`${f.name || "That photo"} is over 40 MB. Try a smaller copy.`);
  let src: ImageBitmap | HTMLImageElement;
  try { src = await decode(file); }
  catch {
    throw new ImportError(isHeic(f)
      ? `This browser can't open HEIC photos (${f.name}). On iPhone, pick it from Photos and it converts itself; elsewhere save it as JPG first.`
      : `${f.name || "That file"} isn't a photo this browser can open. JPG, PNG and WebP work everywhere.`);
  }
  const sw = "naturalWidth" in src ? src.naturalWidth : src.width;
  const sh = "naturalHeight" in src ? src.naturalHeight : src.height;
  const k = Math.min(1, MAX_EDGE / Math.max(sw, sh));
  const w = Math.max(1, Math.round(sw * k)), h = Math.max(1, Math.round(sh * k));
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h); // transparent PNGs get a white back
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(src, 0, 0, w, h);
  if ("close" in src) src.close();
  const blob = await new Promise<Blob>((r, j) => cv.toBlob((b) => (b ? r(b) : j(new ImportError("Could not read that photo."))), "image/jpeg", 0.85));
  cv.width = cv.height = 0;
  return { blob, w, h };
};

export const loadBitmap = async (blob: Blob) => decode(blob);
