
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Menu } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4">

      {/* Menu latéral */}
      <div className="flex items-center">
        <Sheet>
          <SheetTrigger className="p-2">
            <Menu size={24} />
          </SheetTrigger>

          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>AUPLIPRÈS</SheetTitle>
            </SheetHeader>

            <div className="mt-8 flex flex-col gap-6 px-4">
              <a href="/">Accueil</a>
              <a href="#services">Nos services</a>
              <a href="#about">À propos</a>
              <a href="#contact">Contact</a>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Logo */}
      <div className="text-2xl font-bold">
        AUPLIPRÈS
      </div>

      {/* Liens de navigation */}
      <div className="flex items-center gap-8">
        <a href="/contact">Contact</a>
        <a href="/about">À propos</a>
        <a href="/shop">Shop</a>
      </div>

    </nav>
  );
}

export default Navbar;
