import { useState } from "react";
import { UserType } from "../types";
import Image from "next/image";
import Link from "next/link";
import { logout } from "../lib/account";
import { useRouter } from "next/navigation";

export default function Profile({user} : {user: UserType}) {
    const [modal, setModal] = useState<boolean>(false);
    return (
        <div className="relative">
                <Image
                    onClick = {() => setModal(true)}
                    src="/default-pfp-dark.jpg"
                    alt="Profile Pic"
                    height={45}
                    width={45}
                    className="rounded-full object-contain"
                />

            {modal && (
                <div className="flex absolute right-0 top-full z-99 mt-2 w-42 flex-col rounded-lg  bg-white p-1 shadow-lg">
                    <Link
                        href={`/profile/${user.username}`}
                        onClick={() => setModal(false)}
                        className="rounded-md px-4 py-2 text-sm text-black hover:bg-red-400/20"
                    >
                        Profile
                    </Link>

                    <button
                        type="button"
                        onClick={async () => {
                            const { error } = await logout();

                            if (!error) {
                                setModal(false);
                                return window.location.reload();
                            }
                        }}
                        className="cursor-pointer rounded-md px-4 py-2 text-left text-sm text-black hover:bg-red-400/20"
                    >
                        Log Out
                    </button>
                </div>
            )}
        </div>
    )
}