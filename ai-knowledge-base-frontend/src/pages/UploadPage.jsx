import UploadDocument from '../components/UploadDocument';

const UploadPage = () => {
    return (
        <div className="max-w-3xl mx-auto fade-in">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-3">
                    Add New Knowledge
                </h1>
                <p className="text-gray-600">
                    Upload documents to expand the AI's knowledge base immediately
                </p>
            </div>

            <UploadDocument />

            <div className="mt-12 bg-blue-50 rounded-xl p-6 border border-blue-100">
                <h3 className="font-semibold text-blue-900 mb-3">Tips for Good Documentation</h3>
                <ul className="space-y-2 text-blue-800 text-sm list-disc list-inside">
                    <li>Use clear, descriptive titles for your files.</li>
                    <li>Structure content with clear headers and problem/solution sections.</li>
                    <li>Include error codes and exact messages where possible.</li>
                    <li>Supported formats are currently <strong>.txt</strong> and <strong>.md</strong>.</li>
                </ul>
            </div>
        </div>
    );
};

export default UploadPage;