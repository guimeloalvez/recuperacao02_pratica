import { usePeople } from "../hooks/usePersons";
import PeopleCard from "../components/PersonCard"

export function PeoplePage() {
  const { data, isLoading, isError, refetch } = usePeople();

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-700 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <h1 className="font-bold tracking-widest">
            HANGAR <span className="text-teal-400">42</span>
          </h1>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="border-b border-slate-600 pb-5 mb-6">
          <h1 className="text-3xl font-bold">
            Índice de personagens
          </h1>

          <p className="text-sm text-slate-400 mt-2">
            Consulte os personagens do universo Star Wars.
          </p>

          <p className="text-sm text-teal-400 mt-3">
            {data?.length ?? 0} personagens
          </p>
        </div>

        {isLoading && (
          <p className="text-slate-400">
            Carregando personagens...
          </p>
        )}

        {isError && (
          <div>
            <p className="text-red-400">
              Erro ao carregar personagens.
            </p>

            <button
              onClick={() => refetch()}
              className="bg-teal-700 rounded px-4 py-2 mt-3 cursor-pointer"
            >
              Tentar novamente
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {data?.map((person) => (
            <PeopleCard
              key={person.url}
              person={person}
            />
          ))}
        </div>
      </main>
    </div>
  );
}