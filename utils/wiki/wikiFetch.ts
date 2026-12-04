export interface Page {
    title: string;
    content: string;
    author_id?: string;
    updated_at?: string;
}

/**
 * Base64文字列をUint8Arrayに変換する（Blobからのデータ用）
 */
export function base64ToUint8Array(base64: string): Uint8Array {
    const binString = atob(base64);
    return Uint8Array.from(binString, (m) => m.codePointAt(0)!);
}