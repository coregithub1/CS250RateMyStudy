import { getSupabase } from "./supabase";
import {generateUsername} from "unique-username-generator"
export async function HandleLogIn(email: string, password: string): Promise<{ok: true } | {ok: false, error: string}>{
    const supabase = getSupabase();
    const { error } = await supabase.auth.signInWithPassword(
        {
            email,
            password
        }
    );
    if(error){
        return {ok: false, error: error.message};
    }
    return {ok: true}
}
export async function HandleSignUp(email: string, password: string): Promise<{ok: true } | {ok: false, error: string}>{
    const supabase = getSupabase();
    if (password.length < 6) {
        return {
            ok: false,
            error: "Password must be at least 6 characters."
        }
    }
    const passCheck = /[!@#$%^&*(),.?":{}|<>-_=+]/
    if (!passCheck.test(password)) {
        return {
            ok: false,
            error: "Password must include a special character."
        }
    }
    const { data: signUpData, error } = await supabase.auth.signUp(
        {
            email: email.trim(),
            password: password.trim()
        }
    );
    if(error){
        return {ok: false, error: error.message};
    }
    const username = generateUsername("_", 2, 18);
    const {data, error: profileError} = await supabase.from("profiles")
    .insert({
        "user_id": signUpData.user.id,
        "username": username
    })
    .single();
    return {ok: true}
}
export async function logout(){
    return await getSupabase().auth.signOut();
}