import { Icon } from './Icon';

export const TEAM_NAME = 'The Quasars';
export const TEAM_WEBSITE = 'https://michaellegit28.github.io/axiom-academy';
export const TEAM_CONTACT_URL = 'https://t.me/novahenry78';

interface Member {
  nickname: string;
  spaceTitle?: string;
  role: string;
  responsibilities: string;
}

const MEMBERS: readonly Member[] = [
  {
    nickname: 'Michael Fortune',
    spaceTitle: 'The Architect',
    role: 'Tech Lead / System Design',
    responsibilities: 'High-level architecture, API contracts, code reviews, technical decisions',
  },
  {
    nickname: 'Void Whisper',
    spaceTitle: 'Mission Commander',
    role: 'Product Owner / Scrum Master',
    responsibilities: 'Backlog grooming, sprint planning, stakeholder communication, removing blockers',
  },
  {
    nickname: 'Nova Henry',
    spaceTitle: 'Core Engineer',
    role: 'Backend Lead',
    responsibilities: 'Database design, server logic, performance optimisation, API development',
  },
  {
    nickname: 'Black Hole',
    spaceTitle: 'Interface Pilot',
    role: 'Frontend Lead',
    responsibilities: 'UI implementation, design systems, user experience, client-side performance',
  },
  {
    nickname: 'Adebisi',
    spaceTitle: 'Systems Navigator',
    role: 'DevOps / Full-Stack',
    responsibilities: 'CI/CD pipelines, cloud infrastructure, deployment automation, monitoring',
  },
  {
    nickname: 'Luna',
    spaceTitle: 'Quality Sentinel',
    role: 'QA / Test Engineer',
    responsibilities: 'Test automation, bug triage, quality gates, acceptance criteria validation',
  },
  {
    nickname: 'Nebula',
    role: 'Full-Stack Developer',
    responsibilities: 'Works across frontend and backend, and handles edge cases',
  },
];

/**
 * The Quasars emblem: a bright core driving two opposing jets, crossed by an
 * orbit, on a starfield. Drawn in SVG so it stays sharp at any size.
 */
export function QuasarsLogo({ size = 64 }: { size?: number }) {
  return (
    <svg
      className="team-logo"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="The Quasars logo"
    >
      <circle cx="32" cy="32" r="31" className="team-logo__bg" />
      <g className="team-logo__stars">
        <circle cx="10" cy="14" r="1.2" />
        <circle cx="52" cy="50" r="1.4" />
        <circle cx="48" cy="12" r="1" />
        <circle cx="13" cy="50" r="1" />
        <circle cx="56" cy="30" r="0.9" />
      </g>
      <ellipse cx="32" cy="32" rx="23" ry="8" transform="rotate(-24 32 32)" className="team-logo__orbit" />
      <path d="M32 32 L49 9" className="team-logo__jet" />
      <path d="M32 32 L15 55" className="team-logo__jet" />
      <circle cx="32" cy="32" r="12" className="team-logo__glow" />
      <circle cx="32" cy="32" r="6.5" className="team-logo__core" />
    </svg>
  );
}

export function QuasarsTeam() {
  return (
    <section className="card team stack-lg" aria-labelledby="team-title">
      <header className="team__hero">
        <QuasarsLogo size={88} />
        <div className="stack-sm">
          <p className="eyebrow">Our team</p>
          <h2 id="team-title" className="team__name">
            {TEAM_NAME}
          </h2>
          <p className="muted">
            Seven members, one shared goal: practice tools that help students prepare for JAMB and gain the confidence
            to pass.
          </p>
        </div>
      </header>

      <div className="table-wrap team__table-wrap">
        <table className="table team__table">
          <caption className="sr-only">Team members, their space titles, roles and responsibilities</caption>
          <thead>
            <tr>
              <th scope="col">Nickname</th>
              <th scope="col">Space title</th>
              <th scope="col">Role</th>
              <th scope="col">Responsibilities</th>
            </tr>
          </thead>
          <tbody>
            {MEMBERS.map((member) => (
              <tr key={member.nickname}>
                <th scope="row" className="team__nickname">
                  {member.nickname}
                </th>
                <td>{member.spaceTitle ?? <span className="muted">—</span>}</td>
                <td>{member.role}</td>
                <td className="team__responsibilities">{member.responsibilities}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="team__panels">
        <section className="team__panel" aria-labelledby="relief-title">
          <h3 id="relief-title" className="step__title">
            <Icon name="spark" size={18} /> Temporary relief project
          </h3>
          <p className="muted">
            While the team works toward its larger goal, members who are currently held up or waiting for their next step
            are invited to join this temporary relief project. It keeps the team&rsquo;s work moving until the bigger goal
            is reached.
          </p>
        </section>

        <section className="team__panel" aria-labelledby="board-title">
          <h3 id="board-title" className="step__title">
            <Icon name="book" size={18} /> List an examination board
          </h3>
          <p className="muted">
            To request that an examination board be listed on this site, contact Nova Henry on Telegram.
          </p>
          <a className="btn btn--primary" href={TEAM_CONTACT_URL} target="_blank" rel="noopener noreferrer">
            Message Nova Henry on Telegram
          </a>
        </section>
      </div>

      <p className="small muted team__site">
        Official website:{' '}
        <a href={TEAM_WEBSITE} target="_blank" rel="noopener noreferrer">
          michaellegit28.github.io/axiom-academy
        </a>
      </p>
    </section>
  );
}
