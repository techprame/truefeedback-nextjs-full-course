import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="rounded-4xl border-4 bg-white p-20 text-8xl text-black">
        Hello World!
      </h1>
    </div>
  );
}
