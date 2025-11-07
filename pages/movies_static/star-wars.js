import Link from "next/link";
import { movies } from "../../lib/data";

export default function Movie() {
  const starWarsMovie = movies.find((movie) => movie.id === 181808);

  if (!starWarsMovie) {
    return null;
  }

  const { title, description, year } = starWarsMovie;

  return (
    <>
      <h1>
        {title} <small>{year}</small>
      </h1>
      <p>{description}</p>
      <Link href="/movies_static">← Back to all movies</Link>
    </>
  );
}
