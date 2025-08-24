import Link from "next/link";
import React from "react";

function Footer() {
  return (
    <div>
      <footer className="text-center text-xs text-gray-500 mt-8 space-x-4">
        <Link href="#" className="hover:underline">
          Conditions of Use
        </Link>
        <Link href="#" className="hover:underline">
          Privacy Notice
        </Link>
        <Link href="#" className="hover:underline">
          Help
        </Link>
        <p className="mt-1">© 1996–2025 Amazon.com</p>
      </footer>
    </div>
  );
}

export default Footer;
