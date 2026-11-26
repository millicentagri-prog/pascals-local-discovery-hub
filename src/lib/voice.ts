export const MAX_AUDIO_BYTES = 8 * 1024 * 1024;
export const RECORDING_MIMES = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus", "audio/webm"];
export function recordingMime(supported: (mime: string) => boolean): string | undefined {
  return RECORDING_MIMES.find(supported);
}
export function validAudioSize(size: number): boolean {
  return size > 0 && size <= MAX_AUDIO_BYTES;
}
export function audioToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => { const value = reader.result; if (typeof value === "string") resolve(value.slice(value.indexOf(",") + 1)); else reject(new Error("Invalid audio")); };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
