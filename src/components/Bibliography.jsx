const Bibliography = ({references}) => {
  return (
    <div className="space-y-8">
      {references.map((ref, index) => (
        <div
          key={index}
          className="backdrop-blur-md p-6 rounded-xl border border-white/10 shadow-theme transition-colors"
        >
          <p className="paragraph text-sm mb-1">
            <span className="font-semibold">Author:</span> {ref.author || "N/A"}
          </p>
          <h3 className="text-xl font-bold paragraph-accent mb-1">{ref.title}</h3>
          <p className="paragraph text-sm mb-1">
            <span className="font-semibold">Date:</span> {ref.date || "n.d."}
          </p>
          {ref.url && (
            <a
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 transition-colors text-sm mb-2 block"
            >
              {ref.url}
            </a>
          )}
          <p className="text-white/70 mt-2">{ref.annotation}</p>
        </div>
      ))}
    </div>
  );
}

export default Bibliography;