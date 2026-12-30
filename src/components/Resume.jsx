import { Mail, Phone, MapPin, Globe  } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Resume() {
  const linkClass =
    "text-inherit no-underline hover:underline underline-offset-2 focus-visible:outline-none focus-visible:underline";

  return (
    <div className="min-h-screen py-8 px-4 print:p-0 print:min-h-0">
      <main className="mx-auto w-full max-w-[8.5in] bg-white text-[#121212] px-10 py-8 shadow-md print:max-w-none print:p-0 print:shadow-none text-[9.25pt] leading-[1.35]">
        {/* Header */}
        <header className="text-center pb-2.5">
          <h1 className="text-[22pt] font-bold tracking-tight leading-none">
            Josh Williams
          </h1>
          <h2 className="mt-1 text-[11pt] font-medium tracking-wide text-zinc-700">
            Front-End Developer
          </h2>

          {/* Contact Bar */}
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[8.5pt] text-zinc-700">
            <div className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <a href="mailto:joshbenjaminwilliams@gmail.com" className={linkClass}>
                joshbenjaminwilliams@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <span>(704) 550-6761</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <span>Dallas, NC</span>
            </div>
            <div className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <a
                href="https://devportfolio-joshwilliams.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                devportfolio-joshwilliams.netlify.app
              </a>
            </div>
            <div className="flex items-center gap-1">
              <FaGithub className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <a
                href="https://github.com/jwilliams21"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                github.com/jwilliams21
              </a>
            </div>
            <div className="flex items-center gap-1">
              <FaLinkedin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <a
                href="https://www.linkedin.com/in/josh-williams-29020331/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                linkedin.com/in/josh-williams-29020331
              </a>
            </div>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-3.5">
          <h3 className="text-[10pt] font-bold uppercase tracking-wider border-b border-zinc-300 pb-0.5 mb-1.5">
            Summary
          </h3>
          <p className="text-zinc-800">
            Front-End Developer with <span className="font-semibold">10+ years</span> in SaaS
            environments delivering React, JavaScript, and UI features from initial requirements through live
            release. Sole owner of a solo checklist pipeline—having built{" "}
            <span className="font-semibold">400+ production checklists</span> (including ~250
            over the past two years) from customer scoping and PDF/JSX implementation to SQL setup, Git
            branching, UI verification, and production deployment—paired with HTML5/CSS3, Tailwind CSS, and
            Bootstrap, reusable SQL stored procedures, and a strong debugging mindset.
          </p>
        </section>

        {/* Technical Skills */}
        <section className="mt-3.5">
          <h3 className="text-[10pt] font-bold uppercase tracking-wider border-b border-zinc-300 pb-0.5 mb-1.5">
            Technical Skills
          </h3>
          <ul className="space-y-0.5 text-zinc-800">
            <li>
              <span className="font-semibold">Frontend:</span> React, JavaScript (ES6+),
              HTML5, CSS3, Tailwind CSS, Bootstrap, Vite
            </li>
            <li>
              <span className="font-semibold">Databases &amp; Data:</span> SQL (T-SQL), JSON
            </li>
            <li>
              <span className="font-semibold">Tools &amp; Deployment:</span> Git (GitHub,
              GitKraken), VS Code, Netlify, Firebase, Supabase
            </li>
          </ul>
        </section>

        {/* Experience */}
        <section className="mt-3.5">
          <h3 className="text-[10pt] font-bold uppercase tracking-wider border-b border-zinc-300 pb-0.5 mb-1.5">
            Experience
          </h3>

          {/* Company Header */}
          <div className="flex items-baseline justify-between gap-2">
            <h4 className="text-[9.5pt] font-bold">
              Standpoint Technologies — Huntersville, NC (Remote since 2020)
            </h4>
          </div>

          {/* Role 1 */}
          <div className="mt-1">
            <div className="flex items-baseline justify-between gap-2 text-[9pt]">
              <p className="font-semibold text-zinc-800">
                Assistant Director of Support Engineers &amp; Customer Solutions Engineer
              </p>
              <span className="text-zinc-600 whitespace-nowrap">Jan 2023 – Present</span>
            </div>
            <ul className="mt-1 list-disc pl-4 space-y-1 text-zinc-800">
              <li>
                <span className="font-semibold">End-to-End Checklist Delivery:</span> Owned
                custom checklist builds from client scoping and hour/SOW estimation through React/JSX
                development, SQL setup, Git branching, UI visual verification/refinement, and production
                release—delivering 400+ checklists across the catalog (~250 in the past two years) on a
                regular weekly-pace cadence.
              </li>
              <li>
                <span className="font-semibold">UI Features &amp; Front-End Work:</span>{" "}
                Delivered user-requested UI enhancements and front-end updates across JavaScript, HTML5,
                CSS/Bootstrap, and legacy ASPX/XSL views, verifying layouts and dynamic data behavior
                directly in the UI before QA handoff.
              </li>
              <li>
                <span className="font-semibold">SQL &amp; Internal Enablement:</span> Authored
                and QA-tested reusable SQL (T-SQL) stored procedures to standardize recurring team workflows
                and created internal SME guides and technical training materials covering core FieldServio
                modules and data structures.
              </li>
              <li>
                <span className="font-semibold">
                  Bug Investigation &amp; Production Reliability:
                </span>{" "}
                Reproduced complex customer-reported issues, isolated root causes across UI and data layers,
                and documented clear technical reproduction/fix details to speed up engineering resolution.
              </li>
            </ul>
          </div>

          {/* Role 2 */}
          <div className="mt-2.5">
            <div className="flex items-baseline justify-between gap-2 text-[9pt]">
              <p className="font-semibold text-zinc-800">Sr. Support Engineer</p>
              <span className="text-zinc-600 whitespace-nowrap">Jun 2016 – Jan 2023</span>
            </div>
            <ul className="mt-1 list-disc pl-4 space-y-1 text-zinc-800">
              <li>
                <span className="font-semibold">Data &amp; SQL Operations:</span> Wrote and
                executed SQL queries and stored procedures to diagnose production defects, validate data
                mappings, and run controlled updates using imported customer datasets (such as price files
                and sales territory updates).
              </li>
              <li>
                <span className="font-semibold">Customer-to-Engineering Bridge:</span>{" "}
                Partnered with end-users and engineering teams to reproduce edge-case bugs, document clear
                technical reproduction steps, and resolve application issues across a global user base.
              </li>
              <li>
                <span className="font-semibold">
                  HTML/CSS Templates &amp; PDF Footers:
                </span>{" "}
                Maintained and updated HTML and CSS markup for automated email notifications and report
                footers on system-generated PDFs.
              </li>
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section className="mt-3.5">
          <h3 className="text-[10pt] font-bold uppercase tracking-wider border-b border-zinc-300 pb-0.5 mb-1.5">
            Projects
          </h3>

          {/* Project 1 */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-2">
              <h4 className="text-[9.5pt] font-bold">
                FI-PlannR — Early-Retirement &amp; Compound Growth Calculator
              </h4>
              <a
                href="https://fi-plannr.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className={`text-[8.5pt] text-zinc-600 ${linkClass}`}
              >
                fi-plannr.netlify.app
              </a>
            </div>
            <p className="text-[8.5pt] font-medium text-zinc-600">
              React, Tailwind CSS, React Hook Form, Zod, Recharts, Lucide React
            </p>
            <ul className="mt-1 list-disc pl-4 space-y-1 text-zinc-800">
              <li>
                Built a responsive Progressive Web App for modeling compound growth and early-retirement
                (FIRE) bridge strategies across taxable, Roth IRA, 401(k), and HSA accounts.
              </li>
              <li>
                Implemented schema-based form validation with React Hook Form and Zod, dynamic Recharts
                visualizations, and real-time calculations with zero backend dependencies.
              </li>
            </ul>
          </div>

          {/* Project 2 */}
          <div className="mt-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2">
              <h4 className="text-[9.5pt] font-bold">
                NextUp — Instant Task Capture Web App &amp; Chrome Extension
              </h4>
              <a
                href="https://nextup-extension.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className={`text-[8.5pt] text-zinc-600 ${linkClass}`}
              >
                nextup-extension.netlify.app
              </a>
            </div>
            <p className="text-[8.5pt] font-medium text-zinc-600">
              React, Tailwind CSS, localStorage
            </p>
            <ul className="mt-1 list-disc pl-4 space-y-1 text-zinc-800">
              <li>
                Designed and shipped a dual-purpose React productivity app deployed as both a responsive web
                app and a Chrome extension for frictionless task capture.
              </li>
              <li>
                Built persistent client-side state with localStorage, auto-focus input flows, and randomized
                witty placeholder prompts for fast, fun daily use.
              </li>
            </ul>
          </div>
        </section>

        {/* Education */}
        <section className="mt-3.5">
          <h3 className="text-[10pt] font-bold uppercase tracking-wider border-b border-zinc-300 pb-0.5 mb-1.5">
            Education
          </h3>
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <h4 className="text-[9.25pt] font-bold inline">Scrimba</h4>
                <span className="text-zinc-800"> — Front-End Developer Career Path</span>
              </div>
              <span className="text-[8.75pt] text-zinc-600 whitespace-nowrap">Completed Jan 2026</span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <h4 className="text-[9.25pt] font-bold inline">Wingate University</h4>
                <span className="text-zinc-800"> — B.S. in Sport Management (Wingate, NC)</span>
              </div>
              <span className="text-[8.75pt] text-zinc-600 whitespace-nowrap">Aug 2010 – May 2014</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}