import Link from "next/link"

export default function NavbarMain() {
  return (
    <nav>
        <div className="flex justify-center font-bold gap-4 bg-gray-500 py-5">
            <Link className="hover:font-bold" href='/'>หน้าแรก</Link>
            <Link className="hover:font-bold" href='/Category'>หมวดหมู่</Link>
            <Link className="hover:font-bold" href='/talkroom'>ห้องพูดคุย</Link>
            <Link className="hover:font-bold" href='/profile'>สมาชิก</Link>
        </div>
    </nav>
  )
}
