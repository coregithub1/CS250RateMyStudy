import { describe, it, expect, afterEach, vi } from "vitest";
import { getSupabase } from "../lib/supabase";
import { HandleLogIn, HandleSignUp } from "../lib/account";
afterEach(() => {
  vi.unstubAllEnvs();
})

/* Mock the supabase function, each inner object works like supabase.auth.signinwithpassword, then mock the resolved value as this fake stuff 
since the function only uses error we only care about error, not data in the mock
*/
vi.mock("../lib/supabase", () => ({
  getSupabase: () => ({
    auth: {
      signInWithPassword: vi.fn().mockResolvedValue({
        error: null
      }),
    }
  })
}));

describe("Test supabase for auth", () => {
  // supabase.auth.signinwithpassword, in vitest each is like a nesed object to get that right form
  it("Allows a successful log in", async () => {
    const res = await HandleLogIn("1", "cs-student12");
    expect(res.ok).toBe(true);
  })
})