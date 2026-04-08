import Link from "next/link";
import Image from "next/image";
import { SignedIn, UserButton } from "@clerk/nextjs";

export function Nav() {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link href="/" className="brand" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Image src="/logo.svg" alt="Deep Claude" width={28} height={28} />
          <span>Deep Claude</span>
        </Link>

        <div className="nav-links">
          <Link href="/news">资讯</Link>
          <Link href="/news-en">News</Link>
          <Link href="/pricing">Get the Playbook</Link>

          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </div>
    </nav>
  );
}
