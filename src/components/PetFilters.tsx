'use client'

import { IoChevronDown } from 'react-icons/io5'
import Search from './Search'
import type { PetFilters as PetFiltersValue, Sex, Size, Species } from '@/types'

interface PetFiltersProps {
  filters: PetFiltersValue
  onChange: (filters: PetFiltersValue) => void
  isAdmin: boolean
}

const selectClass =
  'h-[52px] w-full cursor-pointer appearance-none rounded-full border border-[#E4EBD9] bg-white pl-[20px] pr-[44px] text-left font-sans text-[14px] text-[#4B4B4B] outline-none transition-colors focus:border-(--primary-color) sm:h-[56px] sm:text-[16px]'

const chevronClass =
  'pointer-events-none absolute right-[18px] top-1/2 -translate-y-1/2 text-[16px] text-[#A7ADA0]'

export default function PetFilters({ filters, onChange, isAdmin = false }: PetFiltersProps) {
  return (
    <div className="flex w-full flex-col gap-[12px] rounded-[24px] bg-white p-[12px] shadow-[0_12px_30px_rgba(67,121,0,0.10)] md:flex-row md:items-center md:rounded-full md:p-[14px]">
      <div className="min-w-0 flex-1">
        <Search search={filters.search} setSearch={(search) => onChange({ ...filters, search })} />
      </div>

      <div className="relative min-w-0 flex-1">
        <label htmlFor="filtro-especie" className="sr-only">
          Espécie
        </label>
        <select
          id="filtro-especie"
          className={selectClass}
          value={filters.species}
          onChange={(e) => onChange({ ...filters, species: e.target.value as Species | '' })}
        >
          <option value="">Todas as espécies</option>
          <option value="cachorro">Cachorro</option>
          <option value="gato">Gato</option>
        </select>
        <IoChevronDown className={chevronClass} />
      </div>

      <div className="relative min-w-0 flex-1">
        <label htmlFor="filtro-porte" className="sr-only">
          Porte
        </label>
        <select
          id="filtro-porte"
          className={selectClass}
          value={filters.size}
          onChange={(e) => onChange({ ...filters, size: e.target.value as Size | '' })}
        >
          <option value="">Todos os portes</option>
          <option value="pequeno">Pequeno</option>
          <option value="medio">Médio</option>
          <option value="grande">Grande</option>
        </select>
        <IoChevronDown className={chevronClass} />
      </div>

      <div className="relative min-w-0 flex-1">
        <label htmlFor="filtro-sexo" className="sr-only">
          Sexo
        </label>
        <select
          id="filtro-sexo"
          className={selectClass}
          value={filters.sex}
          onChange={(e) => onChange({ ...filters, sex: e.target.value as Sex | '' })}
        >
          <option value="">Todos os sexos</option>
          <option value="macho">Macho</option>
          <option value="femea">Fêmea</option>
        </select>
        <IoChevronDown className={chevronClass} />
      </div>

      {isAdmin && (
        <div className="relative min-w-0 flex-1">
          <label htmlFor="filtro-adotado" className="sr-only">
            Adotado
          </label>
          <select
            id="filtro-adotado"
            className={selectClass}
            value={filters.adopted === '' ? '' : String(filters.adopted)}
            onChange={(e) =>
              onChange({
                ...filters,
                adopted: e.target.value === '' ? '' : e.target.value === 'true',
              })
            }
          >
            <option value="">Todos</option>
            <option value="true">Sim</option>
            <option value="false">Não</option>
          </select>
          <IoChevronDown className={chevronClass} />
        </div>
      )}
    </div>
  )
}
