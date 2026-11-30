import { removeBackground } from '@bg0/browser';

/**
 * Uses the same browser-local BG0 background-removal engine as
 * TANSHU ONLINE's approved Instant Passport Photo Studio.
 * The selected photo is processed in the visitor's browser.
 */
export async function removeBackgroundAI(
  source: string,
  onProgress?: (message: string) => void
): Promise<Blob> {
  const response = await fetch(source);
  if (!response.ok) {
    throw new Error('The selected image could not be read. Please upload it again.');
  }

  const input = await response.blob();
  if (!input.type.startsWith('image/')) {
    throw new Error('Please choose a JPG, PNG, or WEBP image.');
  }

  try {
    const result = await removeBackground(input, {
      quality: 'quality',
      onProgress: ({ progress }) => {
        const percent = typeof progress === 'number'
          ? ` ${Math.round(progress * 100)}%`
          : '';
        onProgress?.(`AI background removal is processing…${percent}`);
      }
    });
    return result.blob;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'AI background removal failed.';
    throw new Error(`AI background removal: ${message}`);
  }
}
