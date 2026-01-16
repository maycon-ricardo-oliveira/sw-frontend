// src/pages/Home.tsx
import { useState } from "react";
import { Sidebar } from "../components/layout/Sidebar";
import { SearchForm } from "../components/search/SearchForm";
import { SearchResults } from "../components/search/SearchResults";
import { useSearch } from "../hooks/useSearch";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(true);
  const search = useSearch();

  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar
        menuOpen={menuOpen}
        toggle={() => setMenuOpen(!menuOpen)}
      />

      <div className="flex-1 p-6">
        <div className="flex gap-6 max-w-5xl mx-auto">
          <SearchForm
            type={search.type}
            term={search.term}
            loading={search.loading}
            isDisabled={search.isDisabled}
            setType={search.setType}
            setTerm={search.setTerm}
            onSearch={search.handleSearch}
          />

          <SearchResults
            results={search.results}
            loading={search.loading}
            type={search.type}
          />
        </div>
      </div>
    </div>
  );
}
