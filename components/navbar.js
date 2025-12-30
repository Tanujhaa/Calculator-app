import Link from "next/link";
import ThemeChanger from "./DarkSwitch";
import { Disclosure } from "@headlessui/react";

export default function Navbar() {
  const navigation = ["Product", "Features", "Pricing", "Company", "Blog"];

  return (
    <div className="w-full">
        <Disclosure>
          {({ open }) => (
            <>
              <div className="flex flex-wrap items-center justify-between w-full lg:w-auto">

               <div className="mt-4 flex justify-center">
                 <Link href="/calculator">
                   <a className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-500">
                     Open Calculator
                   </a>
                 </Link>
               </div>
              </div>
            </>
          )}
        </Disclosure>
    </div>
  );
}
