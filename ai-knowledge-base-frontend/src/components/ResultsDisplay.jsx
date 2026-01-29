import { useState, useEffect } from 'react';
import { FileText, Loader2, X, Maximize2 } from 'lucide-react';

const ResultsDisplay = ({ results, isLoading, error }) => {
    const [selectedResult, setSelectedResult] = useState(null);

    useEffect(() => {
        if (selectedResult) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedResult]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-12">
                <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-12 text-red-500 bg-red-50 rounded-lg border border-red-100 p-4">
                <p className="font-medium">Error loading results</p>
                <p className="text-sm mt-1 opacity-80">{error.data?.error || error.message || 'Unknown error occurred'}</p>
            </div>
        );
    }

    if (!results) {
        return null;
    }

    if (results.length === 0) {
        return (
            <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-gray-100 p-8">
                <p className="text-lg">No results found matching your query.</p>
                <p className="text-sm mt-2">Try adjusting your search terms.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 px-1">
                Found {results.length} result{results.length !== 1 ? 's' : ''}
            </h2>
            <div className="grid gap-4">
                {results.map((result, index) => (
                    <div
                        key={index}
                        onClick={() => setSelectedResult(result)}
                        className="group bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-200 hover:border-blue-200 cursor-pointer relative"
                    >
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Maximize2 className="w-5 h-5 text-gray-400 hover:text-blue-500" />
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                                <FileText className="w-6 h-6 text-blue-600" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-blue-700 transition-colors">
                                    {result.metadata?.filename || result.filename || result.source || 'Untitled Document'}
                                </h3>
                                <p className="text-gray-600 text-sm leading-relaxed mb-3 line-clamp-3">
                                    {result.text || result.content}
                                </p>
                                <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                                    <span className="bg-gray-100 px-2 py-1 rounded text-gray-600">
                                        Confidence: {result.confidence ? `${result.confidence.toFixed(1)}%` : 'N/A'}
                                    </span>
                                    {result.metadata?.source && (
                                        <span className="bg-gray-100 px-2 py-1 rounded text-gray-600">
                                            Source: {result.metadata.source}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* View Details Modal */}
            {selectedResult && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedResult(null)}>
                    <div
                        className="bg-white rounded-2xl w-full max-w-3xl max-h-[85vh] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50/50">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-100 rounded-lg">
                                    <FileText className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 leading-none">
                                        {selectedResult.metadata?.filename || selectedResult.filename || selectedResult.source || 'Document Details'}
                                    </h3>
                                    <p className="text-xs text-gray-500 mt-1.5 font-medium">
                                        Confidence Score: <span className="text-blue-600">{selectedResult.confidence ? `${selectedResult.confidence.toFixed(2)}%` : 'N/A'}</span>
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedResult(null)}
                                className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-8 overflow-y-auto custom-scrollbar">
                            <div className="prose prose-blue max-w-none">
                                <pre className="whitespace-pre-wrap font-sans text-gray-700 leading-relaxed text-sm">
                                    {selectedResult.text || selectedResult.content || 'No content available.'}
                                </pre>
                            </div>
                        </div>

                        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
                            <button
                                onClick={() => setSelectedResult(null)}
                                className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ResultsDisplay;