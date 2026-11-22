import Browse from "@/components/Browse";
import { browseProps } from "@/lib/posts";
export const metadata = { title: "Search" };
export default function SearchPage() {
  return (<section className="pt-14"><h1 className="mb-10 font-serif text-5xl font-semibold tracking-tight sm:text-7xl">Search</h1><Browse {...browseProps()} focus /></section>);
}
