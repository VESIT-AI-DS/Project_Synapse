import Person from "./Person";

interface TeamProps {
  guide: string;
  coguide?: string;
  members: string[];
}

export default function Team({ guide, coguide, members }: TeamProps) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border space-y-6">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-slate-500 mb-2">Guide</p>
        <Person name={guide} />
      </div>

      {coguide && (
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-slate-500 mb-2">Co-guide</p>
          <Person name={coguide} />
        </div>
      )}

      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-slate-500 mb-2">Team</p>
        <div className="space-y-2">
          {members.map((member) => (
            <Person key={member} name={member} />
          ))}
        </div>
      </div>
    </div>
  );
}
