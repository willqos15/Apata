import PetsLoadingMessage from './PetsLoadingMessage'

export default function HomePetsFallback() {
  return (
    <>
      <div className="w-full [@media(min-width:1100px)]:order-1 order-1 bg-(--bg-color2) px-[16px] py-[40px] sm:py-[56px]">
        <h1 className="[font-family:var(--font-poppins)] text-center text-[46px] font-semibold leading-[62px] tracking-normal text-(--text-color2)">
          Encontre seu novo melhor amigo
        </h1>
        <p className="mt-[12px] [font-family:var(--font-poppins)] text-center text-[16px] font-light leading-[20px] tracking-normal text-(--text-color2)">
          Filtre por espécie, porte, sexo ou busque pelo nome.
        </p>
      </div>

      <section
        className="scroll-mt-8 [@media(min-width:1100px)]:order-3 order-2 gap-2 xl:w-97.5 items-start flex flex-wrap justify-center mb-4"
        id="adotar"
      >
        <PetsLoadingMessage />
      </section>
    </>
  )
}
