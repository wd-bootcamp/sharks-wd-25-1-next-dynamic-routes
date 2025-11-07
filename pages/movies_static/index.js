import Link from "next/link";

export default function Movies() {
  return (
    <>
      <h1>List of Movies</h1>
      <ul>
        <li>
          <Link href={`/movies_static/aquaman`}>Aquaman</Link>
        </li>
        <li>
          <Link href={`/movies_static/avengers`}>Avengers</Link>
        </li>
        <li>
          <Link href={`/movies_static/star-wars`}>Star Wars</Link>
        </li>
      </ul>
    </>
  );
}
