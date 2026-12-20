import { apiClient, parseWithSchema } from "../../../shared/api";
import { userResponseSchema } from "../model/user.schema";

export async function getMe(signal: AbortSignal) {
  const response = await apiClient.get("/auth/me", { signal });

  return parseWithSchema(userResponseSchema, response.data);
}
