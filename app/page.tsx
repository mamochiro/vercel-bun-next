"use client";

import { useEffect, useState } from "react";
import Card from "@components/Card";

export default function Home() {
  const [apiMessage, setApiMessage] = useState("");

  useEffect(() => {
    async function fetchMessage() {
      const res = await fetch("/api/message");
      const data = await res.json();
      setApiMessage(data.message);
    }
    fetchMessage();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-50 mb-8">
        Welcome to Next.js + Bun
      </h1>

      <p className="mb-6 text-lg text-gray-700 dark:text-gray-300">
        API says: <span className="font-semibold">{apiMessage || "Loading..."}</span>
      </p>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        <Card title="Card 1" description="This is a reusable component." />
        <Card title="Card 2" description="You can add more cards easily." />
        <Card title="Card 3" description="Styled with Tailwind CSS." />
      </div>
    </div>
  );
}