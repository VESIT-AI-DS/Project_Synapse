import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { dbs, getProjectsByYear } from "../db/data";

interface ProjectData {
  grpno: number;
  title: string;
  member1: string;
  member2: string;
  member3: string;
  member4: string;
  guide: string;
  coguide: string;
  description: string;
  github: string;
  ppt?: string;
  demo: string;
  domain: string;
  division?: string;
}

interface ProjectTableProps {
  selectedYear: string;
  onYearChange: (year: string) => void;
}

export default function ProjectTable({ selectedYear, onYearChange }: ProjectTableProps) {
  const navigate = useNavigate();

  const [selectedDomain, setSelectedDomain] = useState<string>("");

  const yearProjects: ProjectData[] = getProjectsByYear(selectedYear);

  const hasDivision = yearProjects.some((p) => p.division);

  const filteredProjects = selectedDomain
    ? yearProjects.filter((p) => p.domain?.trim().toLowerCase().includes(selectedDomain.toLowerCase()))
    : yearProjects;

  const availableDomains = Array.from(
    new Set(yearProjects.map((p) => p.domain?.trim()).filter((domain): domain is string => Boolean(domain))),
  ).sort((a, b) => a.localeCompare(b));

  const colCount = hasDivision ? 5 : 4;

  return (
    <div className="min-h-screen py-12 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 flex flex-col md:flex-row md:justify-between gap-6">
          <h1 className="text-4xl font-bold text-slate-900">Project Gallery</h1>

          {/* Year Selector */}
          <div className="relative w-full md:w-auto">
            <select
              value={selectedYear}
              onChange={(e) => {
                onYearChange(e.target.value);
                setSelectedDomain("");
              }}
              className="w-full md:w-48 appearance-none bg-white border-2 border-slate-200 px-4 py-3 rounded-lg font-semibold"
            >
              {Object.keys(dbs).map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>

            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border">
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Header */}
              <thead>
                <tr className="bg-slate-100 text-sm uppercase text-slate-600 text-left">
                  <th className="px-6 py-4 w-14 text-center">#</th>
                  {hasDivision && <th className="px-6 py-4 w-28 whitespace-nowrap">Division</th>}
                  <th className="px-6 py-4">Title</th>

                  <th className="px-6 py-4 w-56">
                    <div className="flex flex-col gap-1.5">
                      <span>Domain</span>
                      <select
                        value={selectedDomain}
                        onChange={(e) => setSelectedDomain(e.target.value)}
                        className="w-full max-w-[200px] truncate border border-slate-300 bg-white px-2.5 py-1.5 rounded-md text-xs normal-case font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        title={selectedDomain || "All domains"}
                      >
                        <option value="">All</option>
                        {availableDomains.map((domain) => (
                          <option key={domain} value={domain}>
                            {domain}
                          </option>
                        ))}
                      </select>
                    </div>
                  </th>

                  <th className="px-6 py-4 w-48 whitespace-nowrap">Guide</th>
                </tr>
              </thead>

              {/* Body */}
              <tbody className="divide-y divide-slate-100 text-left">
                {filteredProjects.length > 0 ? (
                  filteredProjects.map((project) => (
                    <tr
                      key={`${selectedYear}-${project.division ?? ""}-${project.grpno}`}
                      className="hover:bg-blue-50 cursor-pointer"
                      onClick={() =>
                        navigate(
                          project.division
                            ? `/project/${selectedYear}/${project.grpno}/${project.division}`
                            : `/project/${selectedYear}/${project.grpno}`,
                        )
                      }
                    >
                      <td className="px-6 py-4 text-center">{project.grpno}</td>
                      {hasDivision && <td className="px-6 py-4 whitespace-nowrap">{project.division || "-"}</td>}
                      <td className="px-6 py-4">{project.title}</td>

                      <td className="px-6 py-4">{project.domain?.trim() || "General"}</td>

                      <td className="px-6 py-4 whitespace-nowrap">{project.guide || "-"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={colCount} className="text-center py-10">
                      No projects found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="bg-slate-50 px-6 py-4 flex justify-between">
            <p>
              Showing {filteredProjects.length} of {yearProjects.length}
            </p>

            {selectedDomain && (
              <button onClick={() => setSelectedDomain("")} className="text-blue-600">
                Clear filter
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
