"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                router.push("/login");
                return;
            }

            try {
                const res = await fetch("http://localhost:5000/api/auth/profile", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await res.json();

                if (!res.ok) {
                    router.push("/login");
                    return;
                }

                setUser(data.user);
            } catch (err) {
                console.error(err);
            }
        };

        fetchUser();
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        router.push("/login");
    };

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading...
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-6 border border-gray-100">
                <div className="text-center">
                    <div className="mx-auto h-24 w-24 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-4xl shadow-inner mb-4">
                        {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </div>
                    <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Your Profile</h2>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 space-y-3">
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Full Name</span>
                        <span className="text-base font-medium text-gray-900 mt-1">{user.name}</span>
                    </div>
                    <div className="h-px bg-gray-200"></div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Email Address</span>
                        <span className="text-base font-medium text-gray-900 mt-1">{user.email}</span>
                    </div>
                </div>

                <div className="pt-4 space-y-3">
                    <button
                        onClick={() => router.push("/choose-location")}
                        className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                    >
                        Manage Addresses
                    </button>
                    <button
                        onClick={handleLogout}
                        className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
                    >
                        Sign Out
                    </button>
                </div>
            </div>
        </div>
    );
}