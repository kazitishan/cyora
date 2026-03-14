import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-bold">CYORA</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Please <a href="/login" className="text-primary underline">log in</a> to continue.
      </p>
    </div>
  );
}
