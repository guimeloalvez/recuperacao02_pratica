import type { People } from "../../features/people.type";

type Props = {
  person: People;
};

export default function PeopleCard({ person }: Props) {
  const id = person.url.split("/").filter(Boolean).pop();

  const height =
    person.height === "unknown"
      ? "Não informada"
      : (Number(person.height) / 100)
          .toFixed(2)
          .replace(".", ",") + " m";

  const genders: Record<string, string> = {
    male: "Masculino",
    female: "Feminino",
    hermaphrodite: "Hermafrodita",
    "n/a": "Não se aplica",
    none: "Não se aplica",
    unknown: "Não informado",
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
      <div className="bg-teal-900 px-3 py-2 flex justify-between text-xs text-teal-200">
        <span>Nº {id?.padStart(2, "0")}</span>

        <span>
          {genders[person.gender] || person.gender}
        </span>
      </div>

      <div className="p-4">
        <h2 className="font-semibold text-sm">
          {person.name}
        </h2>

        <div className="flex justify-between items-center mt-4">
          <span className="text-xs text-slate-400">
            ALTURA
          </span>

          <span className="text-sm font-bold">
            {height}
          </span>
        </div>
      </div>
    </div>
  );
}