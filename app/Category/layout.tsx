import NavbarFac from "../components/NavBarFac";
import React from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <NavbarFac/>
        <h1 className='text-2xl text-center text-red-600'>
            Category
        </h1>
        {children}
    </div>
  )
}
