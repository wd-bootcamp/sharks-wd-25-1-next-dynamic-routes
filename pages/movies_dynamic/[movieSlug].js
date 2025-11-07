import Link from "next/link";
import { movies } from "../../lib/data";
import { useRouter } from "next/router";

export default function Movie() {
  const router = useRouter();
  const { movieSlug } = router.query;
  console.log(router.query);

  const currentMovie = movies.find((movie) => movie.slug === movieSlug);

  if (!currentMovie) {
    return <h1>Error: No movie with slug {movieSlug}</h1>;
  }

  const { title, description, year } = currentMovie;

  return (
    <>
      <h1>
        {title} <small>{year}</small>
      </h1>
      <p>{description}</p>
      <Link href="/movies_dynamic">← Back to all movies</Link>
    </>
  );
}
