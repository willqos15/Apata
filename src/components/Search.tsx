'use client'

import type { FormEvent } from 'react'
import { FaSearch } from 'react-icons/fa'

interface SearchProps {
  search: string
  setSearch: (value: string) => void
}

export default function Search({ search, setSearch }: SearchProps) {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-[52px] w-full items-center rounded-full border border-[#E4EBD9] bg-white pl-[18px] pr-[16px] transition-colors focus-within:border-(--primary-color) sm:h-[56px]"
    >
      <button type="submit" aria-label="Buscar" className="mr-[12px] flex shrink-0 items-center text-[#8A8F87]">
        <FaSearch className="text-[18px]" />
      </button>

      <input
        type="text"
        value={search}
        placeholder="Pesquisar"
        onChange={(e) => setSearch(e.target.value)}
        className="w-full min-w-0 bg-transparent font-sans text-[14px] text-[#4B4B4B] outline-none placeholder:text-[#8A8F87] sm:text-[16px]"
      />
    </form>
  )
}
