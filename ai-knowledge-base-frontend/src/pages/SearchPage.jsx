import { useState } from 'react';
import SearchInterface from '../components/SearchInterface';
import ResultsDisplay from '../components/ResultsDisplay';
import { useSearchQuery } from '../features/api/apiSlice';

const SearchPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const { data, error, isLoading } = useSearchQuery(searchTerm, { skip: !searchTerm });

    const handleSearch = (query) => {
        setSearchTerm(query);
    };

    return (
        <div className="max-w-4xl mx-auto fade-in">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
                    Search Knowledge Base
                </h1>
                <p className="text-lg text-gray-600">
                    Find answers quickly using AI-powered semantic search
                </p>
            </div>

            <SearchInterface onSearch={handleSearch} />

            <ResultsDisplay
                results={data?.results}
                isLoading={isLoading}
                error={error}
            />
        </div>
    );
};

export default SearchPage;