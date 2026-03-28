declare module 'ethers' {
  export function verifyMessage(message: string, signature: string): string;
}
