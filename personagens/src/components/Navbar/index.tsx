import { MdCatchingPokemon } from "react-icons/md";

export default function Navbar() {
  return (
    <header className="px-5 md:px-20 py-6 flex items-center justify-between border-b border-b-[rgb(6,0,63)]">
      <div className="flex gap-2">
        <MdCatchingPokemon size={28} color="#153229" />
        <p className="font-black text-[#153229]">HANGAR</p>
        <p className="font-black text-[#26ffba]">42</p>
      </div>

      <nav>
        <ul className="flex items-center gap-5 md:gap-10">
          <li>
            <a href="" className="text-xs md:text-base text-[#000158]">
              CATÁLAGO
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}