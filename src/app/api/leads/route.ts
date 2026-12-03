import { readLeadConfig } from "@/src/lib/legacy-leads/config";
import { handleLeadRequest } from "@/src/lib/legacy-leads/handler";
export const runtime = "nodejs";
export async function POST(request: Request) {
  return handleLeadRequest(request, readLeadConfig(process.env));
}
