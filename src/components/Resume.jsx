import { Mail, Phone, MapPin, Globe,  } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Resume() {
  return (
    <main>
        <section>
            <h1>Josh Williams</h1>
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
                    devportfolio-joshwilliams.netlify.app/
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
                    linkedin.com/in/josh-williams-29020331/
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
            {/* Experience */}
        </section>

        <section>
            {/* Projects */}
        </section>

        <section>
            {/* Education */}
        </section>


    </main>
  )
}