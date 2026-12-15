import Link from "next/link";
import { Suspense } from "react";
import { searchCompanies } from "@/lib/data/companies";

type CompaniesPageProps = {
  searchParams: Promise<{
    q?: string;
  }>;
};

async function CompanySearchResults({
  searchParams,
}: CompaniesPageProps) {
  const { q = "" } = await searchParams;
  const companies = searchCompanies(q);

  return (
    <>
      <form action="/companies" method="GET" className="flex gap-3">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search by company name, ID, country, or industry..."
          className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        />
        <button
          type="submit"
          className="rounded-xl bg-teal-700 px-6 py-3 text-sm font-medium text-white transition hover:bg-teal-800"
        >
          Search
        </button>
      </form>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            {q ? "Search results" : "Available companies"}
          </h2>
          <span className="text-sm text-slate-500">
            {companies.length}{" "}
            {companies.length === 1 ? "company" : "companies"}
          </span>
        </div>

        {companies.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {companies.map((company) => (
              <Link
                key={company.id}
                href={`/companies/${company.id}`}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-teal-300 hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-slate-900 group-hover:text-teal-700">
                      {company.name}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {company.id}
                    </p>
                  </div>

                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
                    {company.verification_status}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 text-sm text-slate-600">
                  <span className="rounded-md bg-slate-100 px-2 py-1">
                    {company.industry}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-1">
                    {company.country}
                  </span>
                </div>

                <p className="mt-4 text-sm text-teal-700">
                  View company profile →
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <h3 className="font-medium text-slate-900">
              No companies found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another company name, identifier, country, or industry.
            </p>
          </div>
        )}
      </section>
    </>
  );
}

export default function CompaniesPage({
  searchParams,
}: CompaniesPageProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-medium text-teal-700">
          Intelligence / Companies
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Company Intelligence
        </h1>
        <p className="text-slate-600">
          Search and investigate companies across the Corporate Atlas dataset.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
            Loading company intelligence...
          </div>
        }
      >
        <div className="space-y-6">
          <CompanySearchResults searchParams={searchParams} />
        </div>
      </Suspense>
    </div>
  );
}