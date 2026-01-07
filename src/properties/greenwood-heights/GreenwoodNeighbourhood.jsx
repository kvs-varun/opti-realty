import GreenwoodSection from './GreenwoodSection';

const GreenwoodNeighbourhood = ({ neighbourhood }) => {
  if (!neighbourhood?.length) return null;

  return (
    <GreenwoodSection
      id="neighbourhood"
      eyebrow="Connectivity"
      title="Neighbourhood"
      subtitle="Strategically positioned close to education, healthcare, business districts and lifestyle avenues."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {neighbourhood.map((group) => (
          <div key={group.category} className="rounded-3xl border border-blue-100/70 bg-white/90 p-6 shadow-lg shadow-blue-100/30 backdrop-blur">
            <div className="text-xs uppercase tracking-[0.3em] text-blue-500">{group.category}</div>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-blue-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </GreenwoodSection>
  );
};

export default GreenwoodNeighbourhood;
