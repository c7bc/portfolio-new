import type { Locale, Project } from './project-data';

export function FilmCaptions({ stem, locale }: { stem: string; locale: Locale }) {
  return (
    <>
      <track kind="captions" srcLang="pt-BR" label="Português (Brasil)" src={`${stem}-pt.vtt`} default={locale === 'pt'} />
      <track kind="subtitles" srcLang="en" label="English" src={`${stem}-en.vtt`} default={locale === 'en'} />
    </>
  );
}

export function ProjectFilm({ project, locale }: { project: Project; locale: Locale }) {
  if (!project.film) return null;

  const title = locale === 'pt' ? 'Demonstração do projeto' : 'Project walkthrough';
  const languages = locale === 'pt'
    ? 'Áudio em português. Legendas em português e inglês.'
    : 'Portuguese audio. Portuguese and English captions.';

  return (
    <section className="project-film" aria-labelledby="project-film-title">
      <h2 id="project-film-title">{title}</h2>
      <video controls playsInline preload="none" poster={project.image} aria-label={`${project.name} — ${title}`}>
        <source src={project.film} type="video/mp4" />
        <FilmCaptions stem={project.film.replace(/\.mp4$/, '')} locale={locale} />
      </video>
      <p>{languages}</p>
    </section>
  );
}
