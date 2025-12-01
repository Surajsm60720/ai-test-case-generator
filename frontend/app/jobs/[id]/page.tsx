"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { ArrowLeft, FileText, Download, ChevronDown, ChevronUp } from "lucide-react";
import { saveAs } from "file-saver";

interface TestCaseStep {
    scenario?: string;
    input?: string;
    expected_output?: string;
}

interface TestCase {
    test_id: string;
    description: string;
    preconditions: string;
    steps: (string | TestCaseStep)[];
    expected_output: string;
}

interface Job {
    id: number;
    filename: string;
    status: string;
    created_at: string;
}

export default function TestCasesPage() {
    const params = useParams();
    const router = useRouter();
    const jobId = params.id;

    const [job, setJob] = useState<Job | null>(null);
    const [testCases, setTestCases] = useState<TestCase[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [expandedTestCase, setExpandedTestCase] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [jobRes, testCasesRes] = await Promise.all([
                    axios.get(`http://localhost:8000/api/v1/jobs/${jobId}`),
                    axios.get(`http://localhost:8000/api/v1/jobs/${jobId}/testcases`)
                ]);

                setJob(jobRes.data);
                setTestCases(testCasesRes.data);
            } catch (err) {
                setError("Failed to load test cases");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (jobId) {
            fetchData();
            const interval = setInterval(fetchData, 5000);
            return () => clearInterval(interval);
        }
    }, [jobId]);

    const toggleTestCase = (testId: string) => {
        setExpandedTestCase(expandedTestCase === testId ? null : testId);
    };

    const exportToJSON = () => {
        const jsonContent = JSON.stringify(testCases, null, 2);
        const blob = new Blob([jsonContent], { type: "application/json" });
        saveAs(blob, `test_cases_job_${jobId}.json`);
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "COMPLETED":
                return <span className="badge badge-success">Completed</span>;
            case "FAILED":
                return <span className="badge badge-error">Failed</span>;
            default:
                return <span className="badge badge-warning">Processing</span>;
        }
    };

    const isComponentBasedTestCase = (steps: (string | TestCaseStep)[]) => {
        return steps.length > 0 && typeof steps[0] === 'object' && 'scenario' in steps[0];
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="spinner mx-auto mb-4"></div>
                    <p className="text-muted">Loading test cases...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="card p-8 max-w-md text-center">
                    <p className="text-error mb-4">{error}</p>
                    <button onClick={() => router.push('/')} className="btn btn-primary">
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="fade-in mb-8">
                    <button
                        onClick={() => router.push('/')}
                        className="btn btn-outline mb-4 inline-flex items-center"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Jobs
                    </button>

                    <div className="card p-6">
                        <div className="flex items-center justify-between flex-wrap gap-4">
                            <div>
                                <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text)' }}>
                                    Test Cases - Job #{jobId}
                                </h1>
                                <div className="flex items-center gap-4 text-sm text-muted">
                                    <span className="flex items-center">
                                        <FileText className="w-4 h-4 mr-1" />
                                        {job?.filename || 'Unknown'}
                                    </span>
                                    <span>{getStatusBadge(job?.status || '')}</span>
                                    <span>
                                        {job?.created_at && new Date(job.created_at).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </span>
                                </div>
                            </div>
                            <button
                                onClick={exportToJSON}
                                className="btn btn-secondary inline-flex items-center"
                                disabled={testCases.length === 0}
                            >
                                <Download className="w-4 h-4 mr-2" />
                                Export JSON
                            </button>
                        </div>
                    </div>
                </div>

                {/* Test Cases */}
                <div className="space-y-4 slide-up">
                    {testCases.length === 0 ? (
                        <div className="card p-12 text-center">
                            <FileText className="w-16 h-16 mx-auto mb-4 text-muted" />
                            <p className="text-muted">No test cases available yet.</p>
                        </div>
                    ) : (
                        testCases.map((tc, index) => {
                            const isExpanded = expandedTestCase === tc.test_id;
                            const isComponentBased = isComponentBasedTestCase(tc.steps);

                            return (
                                <div key={tc.test_id} className="card overflow-hidden">
                                    {/* Test Case Header */}
                                    <button
                                        onClick={() => toggleTestCase(tc.test_id)}
                                        className="w-full px-6 py-4 flex items-center justify-between hover:bg-hover transition"
                                    >
                                        <div className="flex items-center gap-4 text-left">
                                            <span className="badge badge-primary font-mono">
                                                {tc.test_id}
                                            </span>
                                            <h3 className="font-semibold" style={{ color: 'var(--text)' }}>
                                                {tc.description}
                                            </h3>
                                        </div>
                                        {isExpanded ? (
                                            <ChevronUp className="w-5 h-5 text-primary" />
                                        ) : (
                                            <ChevronDown className="w-5 h-5 text-primary" />
                                        )}
                                    </button>

                                    {/* Test Case Details */}
                                    {isExpanded && (
                                        <div className="px-6 py-4 border-t border-border bg-secondary/30">
                                            {/* Preconditions */}
                                            {tc.preconditions && (
                                                <div className="mb-6 p-4 bg-info/10 rounded-md">
                                                    <h4 className="font-bold text-base mb-2 flex items-center" style={{ color: 'var(--info)' }}>
                                                        Preconditions
                                                    </h4>
                                                    <p className="text-base" style={{ color: 'var(--text)' }}>{tc.preconditions}</p>
                                                </div>
                                            )}

                                            {/* Steps */}
                                            <div className="mb-6">
                                                <h4 className="font-semibold text-base mb-3 text-primary">
                                                    Test Steps
                                                </h4>

                                                {isComponentBased ? (
                                                    <div className="overflow-x-auto">
                                                        <table className="table">
                                                            <thead>
                                                                <tr>
                                                                    <th>Scenario</th>
                                                                    <th>Input</th>
                                                                    <th>Expected Result</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {(tc.steps as TestCaseStep[]).map((step, idx) => (
                                                                    <tr key={idx}>
                                                                        <td className="capitalize">{step.scenario}</td>
                                                                        <td className="font-mono text-sm">{step.input}</td>
                                                                        <td>{step.expected_output}</td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                ) : (
                                                    <ol className="space-y-2">
                                                        {(tc.steps as string[]).map((step, idx) => (
                                                            <li key={idx} className="text-sm flex gap-3">
                                                                <span className="font-semibold text-primary">
                                                                    {idx + 1}.
                                                                </span>
                                                                <span className="text-muted">{step}</span>
                                                            </li>
                                                        ))}
                                                    </ol>
                                                )}
                                            </div>

                                            {/* Expected Output */}
                                            {tc.expected_output && (
                                                <div className="p-4 bg-success/10 rounded-md">
                                                    <h4 className="font-bold text-base mb-2 flex items-center" style={{ color: 'var(--success)' }}>
                                                        Expected Output
                                                    </h4>
                                                    <p className="text-base" style={{ color: 'var(--text)' }}>{tc.expected_output}</p>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </main>
    );
}
