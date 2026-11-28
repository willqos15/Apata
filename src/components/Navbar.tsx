"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FiLogIn, FiMenu, FiX } from "react-icons/fi";
import Alert from "./Alert";
import LogoApata from "@/img/logoapata.png";
import { clearToken, getToken, useAuthToken } from "@/lib/auth";
import { logoutAdmin, verifyToken } from "@/lib/api";

export default function Navbar() {
  const router = useRouter();
  const isAdmin = useAuthToken() !== null;
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoutAlertOpen, setLogoutAlertOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  async function goToAdminArea() {
    closeMenu();
    if (!getToken()) {
      router.push('/painel');
      return;
    }

    try {
      await verifyToken();
      router.push('/gerenciar');
    } catch {
      clearToken();
      router.push('/painel');
    }
  }

  async function logout() {
    await logoutAdmin().catch(() => undefined);
    clearToken();
    router.push('/painel');
    router.refresh();
    setLogoutAlertOpen(false);
  }

  return (
    <>
      <header className="sticky top-0 z-100 w-full bg-[#fafbf3] text-[#30351f] [&_a]:font-[Arial,sans-serif] [&_a]:transition-colors [&_button]:transition-colors [&_a]:duration-160 [&_button]:duration-160 [&_a:focus-visible]:outline-3 [&_button:focus-visible]:outline-3 [&_a:focus-visible]:outline-[#437900] [&_button:focus-visible]:outline-[#437900] [&_a:focus-visible]:outline-offset-[5px] [&_button:focus-visible]:outline-offset-[5px]">
        <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between gap-8 px-6 py-2.5 lg:min-h-24 lg:justify-start lg:gap-6 lg:px-8 lg:py-3 min-[1400px]:gap-8 min-[1400px]:px-10">
          <Link
            href="/"
            className="flex size-13 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#b6da7a] lg:size-18"
            onClick={closeMenu}
            aria-label="APATA — página inicial"
          >
            <Image
              src={LogoApata}
              alt="APATA"
              sizes="(max-width: 1023px) 52px, 72px"
              className="size-full object-contain"
            />
          </Link>

          <button
            type="button"
            ref={menuToggleRef}
            className="flex size-11 cursor-pointer items-center justify-center rounded-lg text-[28px] lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
          >
            {menuOpen ? (
              <FiX aria-hidden="true" />
            ) : (
              <FiMenu aria-hidden="true" />
            )}
          </button>

          <nav
            id="menu-principal"
            aria-label="Navegação principal"
            className={`absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] flex-1 flex-col items-stretch gap-5 overflow-y-auto border-t border-[#dce6cf] bg-[#fafbf3] px-6 pt-4 pb-6 shadow-[0_8px_12px_#30351f14] lg:static lg:grid lg:max-h-none lg:grid-cols-[1fr_auto] lg:items-center lg:gap-x-6 lg:gap-y-2 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none ${menuOpen ? "flex" : "hidden"}`}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                closeMenu();
                menuToggleRef.current?.focus();
              }
            }}
          >
            <ul className="m-0 flex list-none flex-col items-stretch justify-center gap-1 p-0 lg:flex-row lg:items-center lg:gap-5 min-[1400px]:gap-6 [&_a]:block [&_a]:py-2.5 [&_a]:text-left [&_a]:text-[22px] [&_a]:leading-[1.3] [&_a]:whitespace-nowrap [&_a:hover]:text-[#437900] lg:[&_a]:text-center lg:[&_a]:text-[20px]">
              <li>
                <Link href="/#adotar" onClick={closeMenu}>
                  Adotar
                </Link>
              </li>
              <li>
                <Link href="/#doar" onClick={closeMenu}>
                  Doar
                </Link>
              </li>
              <li>
                <a
                  href="https://chat.whatsapp.com/CwqD6s5Ft5C9ITPPsE1V7q"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                >
                  Voluntários
                </a>
              </li>
              <li>
                <Link href="/#sobre-nos" onClick={closeMenu}>
                  Sobre nós
                </Link>
              </li>
            </ul>

            <button
              type="button"
              className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border-0 bg-[#b6da7a] p-4 text-[18px] leading-tight font-semibold whitespace-normal text-[#101508] hover:bg-[#a6ce66] lg:px-5 lg:py-3.5 lg:whitespace-nowrap"
              onClick={goToAdminArea}
            >
              <FiLogIn
                aria-hidden="true"
                className="size-5.5 shrink-0 stroke-3"
              />
              <span>Área do administrador</span>
            </button>

            {isAdmin && (
              <ul
                className="col-span-full m-0 flex list-none flex-wrap items-center justify-center gap-6 p-0 text-[16px] lg:flex-nowrap lg:justify-end [&_a:hover]:text-[#437900] [&_button]:cursor-pointer [&_button:hover]:text-[#437900]"
                aria-label="Atalhos do administrador"
              >
                <li>
                  <Link href="/doacoes" onClick={closeMenu}>
                    Doações
                  </Link>
                </li>
                <li>
                  <Link href="/cadastro" onClick={closeMenu}>
                    Cadastrar
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      setLogoutAlertOpen(true);
                    }}
                  >
                    Sair
                  </button>
                </li>
              </ul>
            )}
          </nav>
        </div>
      </header>

      <Alert
        title="AVISO"
        description="Tem certeza que deseja sair da conta?"
        confirmLabel="Sim"
        onConfirm={logout}
        cancelLabel="Não"
        onCancel={() => setLogoutAlertOpen(false)}
        open={logoutAlertOpen}
      />
    </>
  );
}
