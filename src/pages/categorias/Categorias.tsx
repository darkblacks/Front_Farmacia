import { PencilSimpleLine, Pill, PlusCircle, Trash } from '@phosphor-icons/react'

function Categorias() {
  return (
    <main className="min-h-[calc(100vh-88px)] bg-ink px-6 py-16 text-cream">
      <section className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <span className="text-sm font-black uppercase tracking-[0.28em] text-capsule">
            Gestão de categorias
          </span>

          <h1 className="mt-4 text-5xl font-black uppercase leading-none tracking-[-0.05em] md:text-7xl">
            Categorias dos produtos
          </h1>

          <p className="mt-6 text-lg leading-8 text-cream/70">
            Nesta área será possível cadastrar, editar, listar e remover as categorias dos produtos da farmácia digital.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-[2rem] border border-cream/10 bg-graphite p-7 shadow-soft">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-capsule text-cream shadow-glow">
              <PlusCircle size={30} weight="bold" />
            </div>

            <h2 className="text-2xl font-black uppercase tracking-[-0.03em]">
              Criar categoria
            </h2>

            <p className="mt-4 text-sm leading-7 text-cream/65">
              Em breve, esta função permitirá cadastrar novas categorias na API.
            </p>
          </article>

          <article className="rounded-[2rem] border border-cream/10 bg-graphite p-7 shadow-soft">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-capsule text-cream shadow-glow">
              <PencilSimpleLine size={30} weight="bold" />
            </div>

            <h2 className="text-2xl font-black uppercase tracking-[-0.03em]">
              Editar categoria
            </h2>

            <p className="mt-4 text-sm leading-7 text-cream/65">
              As categorias existentes poderão ser atualizadas na fase de CRUD.
            </p>
          </article>

          <article className="rounded-[2rem] border border-cream/10 bg-graphite p-7 shadow-soft">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-capsule text-cream shadow-glow">
              <Trash size={30} weight="bold" />
            </div>

            <h2 className="text-2xl font-black uppercase tracking-[-0.03em]">
              Remover categoria
            </h2>

            <p className="mt-4 text-sm leading-7 text-cream/65">
              A exclusão será conectada ao backend na próxima etapa do projeto.
            </p>
          </article>
        </div>

        <div className="mt-10 rounded-[2rem] border border-capsule/30 bg-capsule/10 p-6">
          <div className="flex items-start gap-4">
            <Pill size={28} weight="fill" className="mt-1 text-capsule" />

            <div>
              <h3 className="text-xl font-black uppercase tracking-[-0.03em]">
                Página preparada para a fase 3
              </h3>

              <p className="mt-2 text-sm leading-7 text-cream/70">
                Esta tela já existe para validar as rotas. O consumo real da API entra na branch de CRUD Categoria.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Categorias