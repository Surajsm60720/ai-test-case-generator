"use client";
import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import JobTable from "@/components/JobTable";
import { Card } from "@/components/ui/Card";

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleUploadSuccess = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <header className="mb-12 fade-in text-center">
          <h1 className="text-5xl font-extrabold mb-4 text-center" style={{ color: 'var(--text)' }}>
            AI Test Case Generator
          </h1>
          <div className="text-center">
            <p className="text-xl mx-auto width-full text-center" style={{ color: 'rgba(5, 3, 21, 0.6)' }}>
              Upload your SRS documents or UI screenshots and generate comprehensive test cases automatically.
            </p>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="grid gap-8">
          {/* Upload Section */}
          <section className="slide-up">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text)' }}>
                Upload Documents
              </h2>
              <FileUpload onUploadSuccess={handleUploadSuccess} />
            </Card>
          </section>

          {/* Jobs Table Section */}
          <section className="slide-up" style={{ animationDelay: '100ms' }}>
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text)' }}>
                Generated Test Cases
              </h2>
              <JobTable refreshTrigger={refreshTrigger} />
            </Card>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-muted">
          <p>Powered by AI for automated test case generation</p>
        </footer>
      </div>
    </main>
  );
}
