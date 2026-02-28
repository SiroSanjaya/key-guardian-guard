import { Connection, PublicKey, clusterApiUrl } from "@solana/web3.js";

export const NETWORK = "devnet";
export const ENDPOINT = clusterApiUrl("devnet");
export const connection = new Connection(ENDPOINT, "confirmed");

// Replace with your deployed program ID
export const PROGRAM_ID = new PublicKey(
  "J5rjjxVQnWgPyt7t7QHKZcbe5fKzirjpZksHpspiHGBM"
);

export const EXPLORER_URL = "https://explorer.solana.com";

export function getExplorerLink(
  type: "tx" | "address",
  value: string
): string {
  return `${EXPLORER_URL}/${type}/${value}?cluster=${NETWORK}`;
}
