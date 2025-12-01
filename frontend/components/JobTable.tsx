"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { FileText, CheckCircle, Clock, AlertTriangle } from "lucide-react";

interface Job {
    id: number;
    filename: string;
    status: string;
    created_at: string;
}

export default function JobTable({ refreshTrigger }: { refreshTrigger: number }) {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchJobs = async () => {
        try {
            const response = await axios.get("http://localhost:8000/api/v1/jobs");
            setJobs(response.data);
        } catch (err) {
            console.error("Failed to fetch jobs", err);
        } finally {
            setLoading(false);
        }
    };

    const viewTestCases = (jobId: number) => {
        window.location.href = `/jobs/${jobId}`;
    };

    useEffect(() => {
        fetchJobs();
        const interval = setInterval(fetchJobs, 5000);
        return () => clearInterval(interval);
    }, [refreshTrigger]);

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "COMPLETED":
                return (
                    <span className="badge badge-success">
                        <CheckCircle className="w-3 h-3" />
                        Completed
                    </span>
                );
            case "PROCESSING":
                return (
                    <span className="badge badge-warning badge-pending">
                        <Clock className="w-3 h-3" />
                        Processing
                    </span>
                );
            case "FAILED":
                return (
                    <span className="badge badge-error">
                        <AlertTriangle className="w-3 h-3" />
                        Failed
                    </span>
                );
            case "CANCELLED":
                return (
                    <span className="badge badge-secondary">
                        <AlertTriangle className="w-3 h-3" />
                        Cancelled
                    </span>
                );
            default:
                return (
                    <span className="badge badge-info">
                        <Clock className="w-3 h-3" />
                        Pending
                    </span>
                );
        }
    };

    const cancelJob = async (jobId: number) => {
        if (!confirm("Are you sure you want to cancel this job? This will stop processing and save your API credits.")) {
            return;
        }

        try {
            await axios.post(`http://localhost:8000/api/v1/jobs/${jobId}/cancel`);
            // Refresh the job list
            fetchJobs();
        } catch (err: any) {
            alert(err.response?.data?.detail || "Failed to cancel job");
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="w-full fade-in">
            {jobs.length === 0 ? (
                <div className="text-center py-12">
                    <FileText className="w-12 h-12 mx-auto mb-4 text-muted" />
                    <p className="text-muted">No jobs found. Upload a document to get started.</p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Filename</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {jobs.map((job) => (
                                <tr key={job.id}>
                                    <td className="font-semibold text-primary">#{job.id}</td>
                                    <td>
                                        <div className="flex items-center">
                                            <FileText className="w-4 h-4 mr-2 text-muted" />
                                            <span className="font-medium">{job.filename}</span>
                                        </div>
                                    </td>
                                    <td>{getStatusBadge(job.status)}</td>
                                    <td className="text-muted text-sm">
                                        {new Date(job.created_at).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                    </td>
                                    <td>
                                        {job.status === "COMPLETED" && (
                                            <button
                                                onClick={() => viewTestCases(job.id)}
                                                className="btn btn-primary btn-sm"
                                            >
                                                View Results
                                            </button>
                                        )}
                                        {(job.status === "PENDING" || job.status === "PROCESSING") && (
                                            <button
                                                onClick={() => cancelJob(job.id)}
                                                className="btn btn-sm"
                                                style={{
                                                    backgroundColor: '#ef4444',
                                                    color: 'white',
                                                    border: 'none'
                                                }}
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
