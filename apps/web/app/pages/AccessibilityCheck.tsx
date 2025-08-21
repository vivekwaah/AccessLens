import React, { useState } from "react";

export function AccessibilityCheck() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [results, setResults] = useState<any | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = async () => {
    setLoading(true);
    setMessage(null);
    setResults(null);
    setSubmittedUrl(null);

    try {
      const response = await fetch("/api/check-accessibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.summary);
        setResults(data.groupedIssues);
        setSubmittedUrl(`https://${url}`);
      } else {
        setMessage(data.error || "Failed to submit URL.");
      }
    } catch (error) {
      setMessage("An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex flex-col items-center justify-start pt-8 px-4">
      <div className="max-w-4xl w-full mb-6">
        <label
          htmlFor="company-website"
          className="block text-sm font-medium text-gray-900 dark:text-white"
        >
          Your URL
        </label>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-gray-500 dark:text-gray-400">https://</span>
          <input
            id="company-website"
            name="company-website"
            type="text"
            placeholder="www.example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-grow bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 text-sm text-gray-900 dark:text-white"
            disabled={loading}
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading || !url}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? "Scanning..." : "Submit"}
          </button>
        </div>
        {message && (
          <div className="mt-2 text-sm text-gray-700 dark:text-gray-300">
            {message}
          </div>
        )}
      </div>

      {submittedUrl && (
        <div className="flex w-full max-w-7xl gap-4">
          {/* Left: Iframe */}
          <div className="w-1/2 border rounded-md overflow-hidden">
            <iframe
              src={submittedUrl}
              title="Scanned Page"
              className="w-full h-[600px] border-none"
            />
          </div>

          {/* Right: Results */}
          <div className="w-1/2 overflow-y-auto max-h-[600px]">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Accessibility Issues
            </h2>
            {results ? (
              Object.entries(results).map(([ruleType, issues]) => (
                <div key={ruleType} className="mb-4">
                  <h3 className="text-md font-medium text-indigo-600 dark:text-indigo-400">
                    {ruleType.charAt(0).toUpperCase() + ruleType.slice(1)} Rules
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {issues.map((issue: any, index: number) => (
                      <li
                        key={index}
                        className="rounded-md border border-gray-300 p-3 text-sm text-gray-800 dark:text-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900"
                      >
                        <strong>{issue.description}</strong>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          Severity: {issue.severity}
                        </div>
                        <div className="mt-1 text-xs text-gray-600 dark:text-gray-300">
                          <code>{issue.element}</code>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                No issues found.
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
