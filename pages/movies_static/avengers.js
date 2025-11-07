import Link from "next/link";
import { movies } from "../../lib/data";

export default function Movie() {
  const avengersMovie = movies.find((movie) => movie.id === 24428);

  if (!avengersMovie) {
    return null;
  }

  const { title, description, year } = avengersMovie;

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
