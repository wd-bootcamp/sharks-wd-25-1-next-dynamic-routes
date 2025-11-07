import { movies } from "@/lib/data";
import Link from "next/link";

export default function Movies() {
  return (
    <>
      <h1>List of Movies</h1>
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            <Link href={`/movies_dynamic/${movie.slug}`}>{movie.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
