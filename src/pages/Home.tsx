import { SearchForm } from "../components/search/SearchForm";
import { SearchResults } from "../components/search/SearchResults";
import { useSearch } from "../hooks/useSearch";
import { AppLayout } from "../components/layout/AppLayout";

export default function Home() {
  const search = useSearch();

  return (
    <AppLayout>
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
    </AppLayout>
    
  
  );
}
