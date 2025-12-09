import Bibliography from "../components/Bibliography";
import bibliography from '../data/bibliography.json'

const AnnotatedBibliography = () => {
  return (
    <div className="min-h-screen bg-theme transition-colors duration-700 pt-24">
      <h1 className="text-5xl font-bold text-center title-accent mb-12">
        Annotated Bibliography
      </h1>
      <div className="max-w-5xl mx-auto px-6">
        <Bibliography references={bibliography}/>
      </div>
    </div>
  );
}

export default AnnotatedBibliography;