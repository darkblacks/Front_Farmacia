import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react'
import {
  CheckCircle,
  MagnifyingGlass,
  PencilSimpleLine,
  Pill,
  PlusCircle,
  Trash,
  XCircle,
} from '@phosphor-icons/react'
import { ClipLoader } from 'react-spinners'
import type Categoria from '../../../models/Categoria'
import { atualizar, buscar, cadastrar, deletar } from '../../../services/Service'

function ListaCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [categoria, setCategoria] = useState<Categoria>({
    id: 0,
    descricao: '',
  })

  const [busca, setBusca] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [categoriaParaDeletar, setCategoriaParaDeletar] = useState<Categoria | null>(null)

  async function buscarCategorias() {
    setIsLoading(true)

    try {
      await buscar('/categorias', setCategorias)
    } catch (error) {
      console.error('Erro ao buscar categorias:', error)
      alert('Erro ao carregar categorias.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    buscarCategorias()
  }, [])

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value,
    })
  }

  function limparFormulario() {
    setCategoria({
      id: 0,
      descricao: '',
    })

    setIsEditing(false)
  }

  async function salvarCategoria(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const descricaoTratada = categoria.descricao.trim()

    if (descricaoTratada.length < 3) {
      alert('Digite uma descrição com pelo menos 3 caracteres.')
      return
    }

    setIsSaving(true)

    try {
      if (isEditing) {
        await atualizar(
          '/categorias',
          {
            id: categoria.id,
            descricao: descricaoTratada,
          },
          setCategoria,
        )

        alert('Categoria atualizada com sucesso!')
      } else {
        await cadastrar(
          '/categorias',
          {
            descricao: descricaoTratada,
          },
          setCategoria,
        )

        alert('Categoria cadastrada com sucesso!')
      }

      limparFormulario()
      await buscarCategorias()
    } catch (error) {
      console.error('Erro ao salvar categoria:', error)
      alert('Erro ao salvar categoria.')
    } finally {
      setIsSaving(false)
    }
  }

  function prepararEdicao(categoriaSelecionada: Categoria) {
    setCategoria(categoriaSelecionada)
    setIsEditing(true)
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  async function confirmarDelete() {
    if (!categoriaParaDeletar) return

    setIsSaving(true)

    try {
      await deletar(`/categorias/${categoriaParaDeletar.id}`)
      alert('Categoria deletada com sucesso!')

      setCategoriaParaDeletar(null)
      await buscarCategorias()
    } catch (error) {
      console.error('Erro ao deletar categoria:', error)
      alert('Erro ao deletar categoria.')
    } finally {
      setIsSaving(false)
    }
  }

  const categoriasFiltradas = useMemo(() => {
    return categorias.filter((item) =>
      item.descricao.toLowerCase().includes(busca.toLowerCase()),
    )
  }, [categorias, busca])

  return (
    <main className="min-h-[calc(100vh-88px)] bg-ink px-6 py-14 text-cream">
      <section className="mx-auto max-w-7xl">
        <div className="mb-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="text-sm font-black uppercase tracking-[0.28em] text-capsule">
              CRUD Categoria
            </span>

            <h1 className="mt-4 text-5xl font-black uppercase leading-none tracking-[-0.05em] md:text-7xl">
              Categorias
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-cream/65">
              Cadastre, edite, pesquise e remova categorias de forma rápida em uma única tela.
            </p>
          </div>

          <div className="rounded-[2rem] border border-cream/10 bg-graphite p-6 shadow-soft">
            <form onSubmit={salvarCategoria}>
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-capsule text-cream shadow-glow">
                    {isEditing ? (
                      <PencilSimpleLine size={26} weight="bold" />
                    ) : (
                      <PlusCircle size={26} weight="bold" />
                    )}
                  </div>

                  <div>
                    <h2 className="text-xl font-black uppercase tracking-[-0.03em] text-cream">
                      {isEditing ? 'Editar categoria' : 'Nova categoria'}
                    </h2>

                    <p className="text-xs text-cream/50">
                      {isEditing
                        ? `Editando categoria #${categoria.id}`
                        : 'Crie uma categoria para os produtos'}
                    </p>
                  </div>
                </div>

                {isEditing && (
                  <button
                    type="button"
                    onClick={limparFormulario}
                    className="rounded-full border border-cream/15 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-cream/70 transition hover:border-capsule hover:text-capsule"
                  >
                    Cancelar
                  </button>
                )}
              </div>

              <label
                htmlFor="descricao"
                className="text-xs font-black uppercase tracking-[0.22em] text-capsule"
              >
                Descrição
              </label>

              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input
                  id="descricao"
                  type="text"
                  name="descricao"
                  value={categoria.descricao}
                  onChange={atualizarEstado}
                  placeholder="Ex: Medicamentos"
                  className="min-h-14 flex-1 rounded-2xl border border-cream/10 bg-ink px-5 text-cream outline-none transition placeholder:text-cream/30 focus:border-capsule"
                />

                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-capsule px-6 text-sm font-black uppercase tracking-[0.16em] text-cream shadow-glow transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <CheckCircle size={21} weight="bold" />
                  {isSaving ? 'Salvando...' : isEditing ? 'Atualizar' : 'Cadastrar'}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mb-8 grid gap-5 rounded-[2rem] border border-cream/10 bg-graphite p-5 shadow-soft md:grid-cols-[1fr_auto] md:items-center">
          <div className="relative">
            <MagnifyingGlass
              size={22}
              weight="bold"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-capsule"
            />

            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Pesquisar categoria..."
              className="h-14 w-full rounded-2xl border border-cream/10 bg-ink pl-12 pr-5 text-cream outline-none transition placeholder:text-cream/30 focus:border-capsule"
            />
          </div>

          <div className="flex items-center justify-between gap-4 rounded-2xl border border-capsule/20 bg-capsule/10 px-5 py-4">
            <Pill size={24} weight="fill" className="text-capsule" />

            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-capsule">
                Total
              </p>
              <p className="text-2xl font-black leading-none text-cream">
                {categorias.length}
              </p>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="flex min-h-[280px] items-center justify-center rounded-[2rem] border border-cream/10 bg-graphite shadow-soft">
            <ClipLoader color="#E53935" size={64} />
          </div>
        ) : categoriasFiltradas.length === 0 ? (
          <div className="rounded-[2rem] border border-cream/10 bg-graphite p-10 text-center shadow-soft">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-capsule/10 text-capsule">
              <XCircle size={36} weight="bold" />
            </div>

            <h2 className="text-2xl font-black uppercase text-cream">
              Nenhuma categoria encontrada
            </h2>

            <p className="mt-3 text-cream/60">
              Cadastre uma nova categoria ou ajuste sua pesquisa.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {categoriasFiltradas.map((item) => (
              <article
                key={item.id}
                className="group rounded-[2rem] border border-cream/10 bg-graphite p-6 shadow-soft transition hover:-translate-y-1 hover:border-capsule/50"
              >
                <div className="mb-8 flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-capsule transition group-hover:bg-capsule group-hover:text-cream group-hover:shadow-glow">
                    <Pill size={29} weight="fill" />
                  </div>

                  <span className="rounded-full border border-cream/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-cream/45">
                    #{item.id}
                  </span>
                </div>

                <h2 className="text-3xl font-black uppercase tracking-[-0.04em] text-cream">
                  {item.descricao}
                </h2>

                <p className="mt-3 text-sm leading-6 text-cream/55">
                  Categoria conectada à API da farmácia digital.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => prepararEdicao(item)}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-capsule/40 px-4 py-3 text-xs font-black uppercase tracking-[0.16em] text-capsule transition hover:bg-capsule hover:text-cream"
                  >
                    <PencilSimpleLine size={18} weight="bold" />
                    Editar
                  </button>

                  <button
                    type="button"
                    onClick={() => setCategoriaParaDeletar(item)}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-red-500/40 px-4 py-3 text-xs font-black uppercase tracking-[0.16em] text-red-400 transition hover:bg-red-500 hover:text-cream"
                  >
                    <Trash size={18} weight="bold" />
                    Deletar
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {categoriaParaDeletar && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-[2rem] border border-red-500/30 bg-graphite p-8 text-cream shadow-soft">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/15 text-red-400">
              <Trash size={34} weight="bold" />
            </div>

            <span className="text-sm font-black uppercase tracking-[0.28em] text-red-400">
              Confirmar exclusão
            </span>

            <h2 className="mt-4 text-4xl font-black uppercase tracking-[-0.05em]">
              Deletar categoria?
            </h2>

            <p className="mt-5 leading-7 text-cream/65">
              Você está prestes a remover a categoria{' '}
              <strong className="text-cream">{categoriaParaDeletar.descricao}</strong>.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setCategoriaParaDeletar(null)}
                className="rounded-full border border-cream/15 px-6 py-4 text-sm font-black uppercase tracking-[0.16em] text-cream transition hover:border-capsule hover:text-capsule"
              >
                Cancelar
              </button>

              <button
                type="button"
                onClick={confirmarDelete}
                disabled={isSaving}
                className="rounded-full bg-red-500 px-6 py-4 text-sm font-black uppercase tracking-[0.16em] text-cream transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSaving ? 'Deletando...' : 'Confirmar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default ListaCategorias