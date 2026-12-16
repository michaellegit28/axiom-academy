import { Link } from 'react-router-dom';
import quasarsLogo from '../assets/quasars-logo.jpg';
import { Icon } from './Icon';

export const TEAM_NAME = 'The Quasars';
export const TEAM_WEBSITE = 'https://michaellegit28.github.io/axiom-academy';
export const TEAM_CONTACT_URL = 'https://t.me/novahenry78';

export const COLLABORATION_NOTE = 'The Quasars is a team of developers, in collaboration with Gen 300+.';
export const TEMPORARY_SITE_NOTE =
  'This website is a temporary study site for students, and for students on our wait-list for the main project.';

interface Member {
  nickname: string;
  spaceTitle?: string;
  role: string;
  responsibilities: string;
}

export const MEMBERS: readonly Member[] = [
  {
    nickname: 'Nova Henry',
    spaceTitle: 'The Architect',
    role: 'Tech Lead / System Design · Team leader',
    responsibilities: 'High-level architecture, API contracts, code reviews, technical decisions',
  },
  {
    nickname: 'Void Whisper',
    spaceTitle: 'Mission Commander',
    role: 'Product Owner / Scrum Master',
    responsibilities: 'Backlog grooming, sprint planning, stakeholder communication, removing blockers',
  },
  {
    nickname: 'Adebisi',
    spaceTitle: 'Systems Navigator',
    role: 'DevOps / Full-Stack',
    responsibilities: 'CI/CD pipelines, cloud infrastructure, deployment automation, monitoring',
  },
  {
    nickname: 'Michael Fortune',
    spaceTitle: 'Core Engineer',
    role: 'Backend Lead',
    responsibilities: 'Database design, server logic, performance optimisation, API development',
  },
  {
    nickname: 'Jonas Kahnwald',
    spaceTitle: 'Interface Pilot',
    role: 'Frontend Lead',
    responsibilities: 'UI implementation, design systems, user experience, client-side performance',
  },
  {
    nickname: 'Luna',
    spaceTitle: 'Quality Sentinel',
    role: 'QA / Test Engineer',
    responsibilities: 'Test automation, bug triage, quality gates, acceptance criteria validation',
  },
];

/** The Quasars emblem, supplied by the team. */
export function QuasarsLogo({ size = 64 }: { size?: number }) {
  return (
    <img
      className="team-logo"
      src={quasarsLogo}
      width={size}
      height={size}
      alt="The Quasars logo"
      decoding="async"
    />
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
            A team of developers: six members, one shared goal, and in collaboration with Gen 300+.
          </p>
          <p className="small muted">{TEMPORARY_SITE_NOTE}</p>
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
            To request that an examination board be listed on this site, contact our team leader, Nova Henry, on Telegram.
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

/** A short, quiet team strip for students on Home. The full roster lives on About. */
export function QuasarsStrip() {
  return (
    <section className="card team-strip" aria-labelledby="strip-title">
      <div className="team-strip__head">
        <QuasarsLogo size={56} />
        <div className="stack-sm">
          <p className="eyebrow">{TEAM_NAME}</p>
          <h2 id="strip-title" className="section-title">
            {COLLABORATION_NOTE}
          </h2>
          <p className="muted">{TEMPORARY_SITE_NOTE}</p>
        </div>
      </div>
      <ul className="team-strip__list list-reset">
        {MEMBERS.map((member) => (
          <li key={member.nickname} className="team-strip__item">
            <span className="team-strip__name">{member.nickname}</span>
            <span className="small muted">{member.role}</span>
          </li>
        ))}
      </ul>
      <div className="team-strip__contact">
        <p className="small">
          <strong>Questions, or want an examination board listed?</strong> Reach our team leader, Nova Henry, on Telegram.
        </p>
        <a className="btn btn--primary" href={TEAM_CONTACT_URL} target="_blank" rel="noopener noreferrer">
          Message Nova Henry on Telegram
        </a>
      </div>
      <Link to="/about" className="link-arrow">
        About the project and team
      </Link>
    </section>
  );
}
