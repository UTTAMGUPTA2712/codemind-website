import Link from "next/link"
import Image from "next/image"
import { Github } from "lucide-react"

export function Navbar() {
    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-14 items-center justify-between">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                        <Image src="/logo.png" alt="CodeMind Logo" width={32} height={32} className="rounded-md" />
                        <span>CodeMind</span>
                    </Link>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
                        About
                    </Link>
                    <Link href="/changelog" className="text-sm font-medium hover:text-primary transition-colors">
                        Changelog
                    </Link>
                    <Link
                        href="https://github.com/UTTAMGUPTA2712/codemind"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-primary transition-colors"
                    >
                        <Github className="h-4 w-4" />
                        GitHub
                    </Link>
                </div>
            </div>
        </nav>
    )
}
