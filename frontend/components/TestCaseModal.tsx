"use client";

import { X, CheckCircle } from "lucide-react";

interface TestCase {
    test_id: string;
    description: string;
    preconditions: string;
    steps: string[];
    expected_output: string;
}

interface TestCaseModalProps {
    isOpen: boolean;
    onClose: () => void;
    testCases: TestCase[];
    jobId: number;
}

export default function TestCaseModal({ isOpen, onClose, testCases, jobId }: TestCaseModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-800">Generated Test Cases (Job #{jobId})</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6 text-gray-600" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {testCases.length === 0 ? (
                        <div className="text-center py-12 text-gray-500">
                            <p>No test cases generated yet.</p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {testCases.map((tc, index) => (
                                <div key={index} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                                    {/* Test ID */}
                                    <div className="flex items-center mb-3">
                                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                                        <span className="font-semibold text-lg text-blue-600">{tc.test_id}</span>
                                    </div>

                                    {/* Description */}
                                    <div className="mb-3">
                                        <h4 className="text-sm font-medium text-gray-500 mb-1">Description</h4>
                                        <p className="text-gray-800">{tc.description}</p>
                                    </div>

                                    {/* Preconditions */}
                                    <div className="mb-3">
                                        <h4 className="text-sm font-medium text-gray-500 mb-1">Preconditions</h4>
                                        <p className="text-gray-700">{tc.preconditions}</p>
                                    </div>

                                    {/* Steps */}
                                    <div className="mb-3">
                                        <h4 className="text-sm font-medium text-gray-500 mb-1">Steps</h4>
                                        <ol className="list-decimal list-inside space-y-1">
                                            {tc.steps.map((step, idx) => (
                                                <li key={idx} className="text-gray-700">{step}</li>
                                            ))}
                                        </ol>
                                    </div>

                                    {/* Expected Output */}
                                    <div>
                                        <h4 className="text-sm font-medium text-gray-500 mb-1">Expected Output</h4>
                                        <p className="text-gray-700">{tc.expected_output}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-gray-200 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-md font-medium transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
