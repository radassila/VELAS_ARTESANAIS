import { Link } from "react-router-dom"
import logo from "../../assets/logo-rosa.png"

export function Header() {
  return (
    <header className="w-full border-b bg-marrom">
      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col items-center gap-1 md:flex-row md:justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex justify-center">
          <img
            src={logo}
            alt="Velas Dada"
            className="h-14 md:h-10 w-auto"
          />
        </Link>

        {/* Navegação */}
        <nav className="flex gap-8 text-sm md:text-base text-branco font-semibold">
          <Link to="/" className="hover:underline">
            Velas
          </Link>
          <Link to="/" className="hover:underline">
            Kits
          </Link>
          <Link to="/" className="hover:underline">
            Orçamento
          </Link>
          <Link to="/" className="hover:underline">
            Carrinho
          </Link>
          <Link to="/" className="hover:underline">
            Perfil
          </Link>          
        </nav>
      </div>
    </header>
  )
}
