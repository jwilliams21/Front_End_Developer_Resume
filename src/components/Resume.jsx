import { Mail, Phone, MapPin, Globe  } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Resume() {
  return (
    <main>
        <section>
            <h1 className="text-3xl font-bold text-sky-950 uppercase">Josh Williams</h1>
            <h2>Front-End Developer</h2>
        </section>

        <hr />

        <section>
            <div><Mail /> joshbenjaminwilliams@gmail.com</div>
            <div><Phone /> (704) 550-6761</div>
            <div><MapPin /> Dallas, NC</div>
            <div>
                <Globe /> 
                <a 
                href="https://devportfolio-joshwilliams.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-inherit no-underline hover:underline underline-offset-4 focus-visible:outline-none focus-visible:underline"
                >
                    devportfolio-joshwilliams.netlify.app
                </a>
            </div>
            <div>
                <FaGithub />
                <a
                    href="https://github.com/jwilliams21"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-inherit no-underline hover:underline underline-offset-4 focus-visible:outline-none focus-visible:underline"
                >
                    github.com/jwilliams21
                </a>
            </div>
            <div>
                <FaLinkedin />
                <a
                    href="https://www.linkedin.com/in/josh-williams-29020331/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-inherit no-underline hover:underline underline-offset-4 focus-visible:outline-none focus-visible:underline"
                >
                    linkedin.com/in/josh-williams-29020331
                </a>
            </div>
        </section>

        <section>
            <h3>Summary</h3>
            <p>
                Front-End Developer with <span className="font-bold">10+ years</span> in SaaS environments delivering React, JavaScript, and UI features from initial requirements through live release. 
                Sole owner of a solo checklist pipeline—having built <span className="font-bold">400+ production checklists</span> (including ~250 over the past two years) from customer scoping and 
                PDF/JSX implementation to SQL setup, Git branching, QA, and production deployment—paired with HTML5/CSS3, Tailwind CSS, and Bootstrap, reusable SQL 
                stored procedures, and a strong debugging mindset.
            </p>
        </section>

        <section>
            <h3>Technical Skills</h3>
            <ul>
                <li><span className="font-bold">Frontend:</span> React, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap, Vite</li>
                <li><span className="font-bold">Databases &amp; Data:</span> SQL (T-SQL), JSON</li>
                <li><span className="font-bold">Tools &amp; Deployment:</span> Git (GitHub, GitKraken), VS Code, Netlify, Firebase, Supabase</li>
            </ul>
        </section>

        <section>
            <h3>Experience</h3>
            <h4>Standpoint Technologies - Dallas, NC (Remote since 2020)</h4>
            <p>Assistant Director of Support Engineers & Customer Solutions Engineer | Jan 2023 - Present</p>
            <ul>
                <li>
                    <span className="font-bold">End-to-End Checklist Delivery:</span> Owned custom checklist builds from client scoping and hour/SOW estimation through React/JSX development, 
                    SQL setup, Git branching, UI visual verification/refinement, and production release—delivering 400+ checklists across the catalog (~250 in the past two years) 
                    on a regular weekly-pace cadence.
                </li>
                <li>
                    <span className="font-bold">UI Features & Front-End Work:</span> Delivered user-requested UI enhancements and front-end updates across JavaScript, HTML5, CSS/Bootstrap, 
                    and legacy ASPX/XSL views, verifying layouts and dynamic data behavior directly in the UI before QA handoff.
                </li>
                <li>
                    <span className="font-bold">SQL & Internal Enablement:</span> Authored and QA-tested reusable SQL (T-SQL) stored procedures to standardize recurring team workflows 
                    and created internal SME guides and technical training materials covering core FieldServio modules and data structures.
                </li>
                <li>
                    <span className="font-bold">Bug Investigation & Production Reliability:</span> Reproduced complex customer-reported issues, isolated root causes across UI and data layers, 
                    and documented clear technical reproduction/fix details to speed up engineering resolution.
                </li>
            </ul>
            <p>Sr. Support Engineer | Jun 2016 - Jan 2023</p>
            <ul>
                <li>
                    <span className="font-bold">Data & SQL Operations:</span> Wrote and executed SQL queries and stored procedures to diagnose production defects, validate data mappings, and 
                    run controlled updates using imported customer datasets (e.g., price files, sales territory updates, etc.).
                </li>
                <li>
                    <span className="font-bold">Customer-to-Engineering Bridge:</span> Partnered with end-users and engineering teams to reproduce edge-case bugs, document clear technical 
                    reproduction steps, and resolve application issues across a global user base.
                </li>
                <li>
                    <span className="font-bold">HTML/CSS Templates & PDF Footers:</span> Maintained and updated HTML and CSS markup for automated email notifications and report footers on system-generated PDFs.
                </li>
            </ul>
        </section>

        <section>
            <h3>Projects</h3>
            <h4>FI-PlannR - Early-Retirement & Compound Growth Calculator</h4>
            <p>
                <a 
                href="https://fi-plannr.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                >fi-plannr.netlify.app</a> | React, Tailwind CSS, React Hook Form, Zod, Recharts, Lucide React
            </p>
            <ul>
                <li>
                    Built a responsive Progressive Web App for modeling compound growth and early-retirement (FIRE) bridge strategies across taxable, Roth IRA, 401(k), and HSA accounts.
                </li>
                <li>
                    Implemented schema-based form validation with React Hook Form and Zod, dynamic Recharts visualizations, and real-time calculations with zero backend dependencies.
                </li>
            </ul>
            <h4>NextUp - Instant Task Capture Web App & Chrome Extension</h4>
            <p>
                <a 
                href="https://nextup-extension.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                >nextup-extension.netlify.app</a> | React, Tailwind CSS, localStorage
            </p>
            <ul>
                <li>
                    Designed and shipped a dual-purpose React productivity app deployed as both a responsive web app and a Chrome extension for frictionless task capture.
                </li>
                <li>
                    Built persistent client-side state with localStorage, auto-focus input flows, and randomized witty placeholder prompts for fast, fun daily use.
                </li>
            </ul>
        </section>

        <section>
            <h3>Education</h3>
            <h4>Scrimba - Online</h4>
            <p>Front-End Developer Career Path | Completed Jan 2026</p>
            <h4>Wingate University - Wingate, NC</h4>
            <p>Bachelor of Science (B.S.) in Sport Management | Aug 2010 - May 2014</p>
        </section>


    </main>
  )
}