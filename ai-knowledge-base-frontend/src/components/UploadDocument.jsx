import { useState } from 'react';
import { Upload, Check, AlertCircle, Loader2 } from 'lucide-react';
import { useAddDocumentMutation } from '../features/api/apiSlice';

const UploadDocument = () => {
    const [file, setFile] = useState(null);
    const [addDocument, { isLoading, isSuccess, isError, error }] = useAddDocumentMutation();
    const [uploadStatus, setUploadStatus] = useState('idle');

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setUploadStatus('idle');
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        try {
            await addDocument(formData).unwrap();
            setUploadStatus('success');
            setFile(null);
            setTimeout(() => setUploadStatus('idle'), 3000);
        } catch (err) {
            setUploadStatus('error');
            console.error('Failed to upload file:', err);
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Upload className="w-5 h-5 text-blue-600" />
                Upload Knowledge Document
            </h3>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="flex-1 w-full">
                    <input
                        type="file"
                        accept=".txt,.md"
                        onChange={handleFileChange}
                        className="block w-full text-sm text-gray-500
                            file:mr-4 file:py-2 file:px-4
                            file:rounded-full file:border-0
                            file:text-sm file:font-semibold
                            file:bg-blue-50 file:text-blue-700
                            hover:file:bg-blue-100
                            cursor-pointer"
                    />
                    <p className="mt-1 text-xs text-gray-400">Supported formats: .txt, .md</p>
                </div>

                <button
                    onClick={handleUpload}
                    disabled={!file || isLoading}
                    className={`px-6 py-2 rounded-lg font-medium transition-all flex items-center gap-2
                        ${!file
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : isLoading
                                ? 'bg-blue-100 text-blue-700 cursor-wait'
                                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
                        }`}
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Uploading...
                        </>
                    ) : (
                        'Upload'
                    )}
                </button>
            </div>

            {/* Status Messages */}
            {uploadStatus === 'success' && (
                <div className="mt-4 p-3 bg-green-50 text-green-700 rounded-lg flex items-center gap-2 text-sm animate-in fade-in slide-in-from-top-2">
                    <Check className="w-4 h-4" />
                    Document uploaded and ingested successfully!
                </div>
            )}

            {uploadStatus === 'error' && (
                <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg flex items-center gap-2 text-sm animate-in fade-in slide-in-from-top-2">
                    <AlertCircle className="w-4 h-4" />
                    {error?.data?.error || 'Failed to upload document. Please try again.'}
                </div>
            )}
        </div>
    );
};

export default UploadDocument;