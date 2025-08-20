import Link from "next/link"

export default function NavbarFac() {
  return (
    <nav>
        <div className="flex justify-center gap-4 bg-gray-500 py-5">
            <Link className="hover:font-bold" href='/Category/adventureaction'>adventureaction</Link>
            <Link className="hover:font-bold" href='/Category/drama'>drama</Link>
            <Link className="hover:font-bold" href='/Category/entertainment'>entertainmentE</Link>
        </div>
    </nav>
  )
}
