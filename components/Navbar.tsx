"use client"
import { useEffect, useState, useTransition } from "react";
import { HandleLogIn, HandleSignUp } from "../lib/account";
import { useRouter } from "next/navigation";
import { getSupabase } from "../lib/supabase";
import { UserType } from "../types";
import Image from "next/image";
import Profile from "./Profile";


export default function NavBar({user} : {user: UserType}) {
    const [popUp, setPopUp] = useState<"login" | "signup" | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();
    
    return (
        <header>
            <div className="mx-auto flex items-center justify-between px-6 py-5">
                <strong>
                    RateMy<span className="text-red-600">Study</span>
                </strong>
                {!user ? (
                <div className="flex gap-1 items-center justify-center">
                    <button
                        onClick={() => {
                            setPopUp("login")
                        }}
                        className="px-2 bg-red-600 font-bold cursor-pointer hover:opacity-50 text-white py-1 rounded-md">
                        Log in
                    </button>
                    <button
                        onClick={() => {
                            setPopUp("signup")
                        }}
                        className="px-2 py-1 border-red-600 border text-red-600 cursor-pointer hover:opacity-50 rounded-md">
                        Sign Up
                    </button>
                </div>
                ): (
                    <Profile user = {user}/>
                )}
            </div>
            {popUp && (
                <div
                    className="fixed inset-0 z-999 flex items-center justify-center px-4 bg-black/60"
                    onClick={() => setPopUp(null)}>
                    <div
                        className="flex flex-col w-97 justify-center gap-2 rounded-xl bg-white p-6 shadow-xl"
                        onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-2xl font-bold flex items-center justify-between">
                            {popUp === "login" ? "Log In" : "Sign Up"}
                            <button
                                className="text-gray-500 text-sm hover:text-black"
                                onClick={() => setPopUp(null)}
                            >
                                x
                            </button>
                        </h2>
                        <p className="text-sm text-gray-500">
                            {popUp === "login" ? "Welcome Back!" : "Welcome!"}
                        </p>
                        <form
                            onSubmit={(e) => {
                                startTransition(async () => {
                                    setError(null);
                                    e.stopPropagation();
                                    e.preventDefault();
                                    const form = new FormData(e.currentTarget);
                                    const email = form.get("email") as string;
                                    const password = form.get("password") as string;
                                    if (popUp === "login") {
                                        const res = await HandleLogIn(email, password);
                                        if (res.ok === false) {
                                            return setError(res.error);
                                        }
                                    }
                                    else {
                                        const res = await HandleSignUp(email, password);
                                        if (res.ok === false) {
                                            return setError(res.error);
                                        }
                                    }
                                    setPopUp(null)
                                    return window.location.reload();
                                }
                                )
                            }}
                            className="flex flex-col items-center w-full h-full gap-2">
                            <input
                                type="email"
                                name="email"
                                placeholder="Email here"
                                className=" outline-none border border-gray-500 p-2 rounded-xl w-full" />
                            <input
                                type="password"
                                name="password"
                                placeholder="Password here"
                                className=" outline-none border border-gray-500 p-2 rounded-xl w-full" />
                            {error && (
                                <p className="text-red-500 font-bold">
                                    {error}
                                </p>
                            )}
                            <button
                                type="submit"
                                disabled={isPending}
                                className="w-full rounded-xl cursor-pointer hover:opacity-75 duration-200 bg-red-700 p-2 text-white">
                                {popUp === "login" ? "Log In" : "Create Account"}
                            </button>
                            {popUp === "login" ? (
                                <p className="text-gray-600 font-light mt-auto">
                                    Don't have an account with us? {' '}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setError(null);
                                            setPopUp("signup")
                                        }}
                                        className="text-red-700 cursor-pointer">
                                        Sign Up
                                    </button>
                                </p>
                            ) : (
                                <p className="text-gray-600 font-light mt-auto">
                                    Have an account with us? {' '}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setError(null);
                                            setPopUp("login")
                                        }}
                                        className="text-red-700 cursor-pointer">
                                        Log in
                                    </button>
                                </p>
                            )}
                        </form>

                    </div>
                </div>
            )}
        </header>
    )
}