import { NavLink } from "react-router-dom"
import { FaInstagram, FaWhatsapp } from "react-icons/fa"
import { MdEmail } from "react-icons/md"

const Footer = () => {

    return (

        <footer
            className="
                bg-[#efe6da]
                border-t
                border-[#e2d6c6]
                mt-20
            "
        >

            <div
                className="
                    max-w-7xl
                    mx-auto
                    px-8
                    py-12
                    grid
                    grid-cols-3
                    gap-10
                "
            >

                <div>

                    <h3
                        className="
                            text-2xl
                            font-serif
                            text-[#3b2a24]
                        "
                    >
                        L2 ANCESTRAL
                    </h3>

                    <p
                        className="
                            mt-4
                            text-sm
                            text-[#5d534a]
                        "
                    >
                        Aromas, decoración y tradición artesanal para
                        transformar espacios y crear experiencias únicas.
                    </p>

                </div>

                <div>

                    <h4
                        className="
                            font-semibold
                            text-[#3b2a24]
                            mb-4
                        "
                    >
                        Navegación
                    </h4>

                    <div className="flex flex-col gap-2">

                        <NavLink to="/">Inicio</NavLink>

                        <NavLink to="/category/velas">Velas</NavLink>

                        <NavLink to="/category/difusores">Difusores</NavLink>

                        <NavLink to="/category/mochilas">Mochilas</NavLink>

                        <NavLink to="/category/kits">Kits</NavLink>

                    </div>

                </div>

                <div>

                    <h4
                        className="
                            font-semibold
                            text-[#3b2a24]
                            mb-4
                        "
                    >
                        Contáctanos
                    </h4>

                    <div className="flex flex-col gap-4">

                        <a
                            href="https://instagram.com/l2ancestral"
                            target="_blank"
                            className="
                                flex
                                items-center
                                gap-3
                                hover:text-[#7d8b72]
                                transition
                            "
                        >
                            <FaInstagram size={20} />
                            <span>Instagram</span>
                        </a>

                        <a
                            href="https://wa.me/573000000000"
                            target="_blank"
                            className="
                                flex
                                items-center
                                gap-3
                                hover:text-[#7d8b72]
                                transition
                            "
                        >
                            <FaWhatsapp size={20} />
                            <span>WhatsApp</span>
                        </a>

                        <a
                            href="mailto:contacto@l2ancestral.com"
                            className="
                                flex
                                items-center
                                gap-3
                                hover:text-[#7d8b72]
                                transition
                            "
                        >
                            <MdEmail size={20} />
                            <span>Correo</span>
                        </a>

                    </div>

                </div>

            </div>

            <div
                className="
                    border-t
                    border-[#ddd0be]
                    py-6
                    text-center
                    text-sm
                    text-[#6c6258]
                "
            >

                © 2026 L2 Ancestral · Creado con inspiración en la naturaleza y el arte artesanal.

            </div>

        </footer>

    )

}

export default Footer