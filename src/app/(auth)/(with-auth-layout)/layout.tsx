"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";


interface NavLink {
  name: string,
  href: string,
}

const navLinks: Array<NavLink> = [
  { name: 'Login', 'href': '/login' },
  { name: 'Register', 'href': '/register' },
]

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const pathName = usePathname();
  return (
    <>
      {
        navLinks.map((navLink: NavLink) => {
          const isActive = pathName.startsWith(navLink.href)
          return <Link href={navLink.href} key={navLink.name}
          className={isActive ? "font-bold mr-4" : "text-blue-500 mr-4"}>
            {navLink.name}
          </Link>
        })
      }
      {children}
      <div
        style={{
          backgroundColor: "yellow",
          padding: "1rem",
        }}
      >
        Footer
      </div>
    </>
  );
}
