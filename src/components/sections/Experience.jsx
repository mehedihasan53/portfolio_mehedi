import experience from '../../data/experience.js';
import Reveal from '../ui/Reveal.jsx';

export default function Experience() {
  return (
    <section className="spread" id="experience">
      <Reveal as="h2">Professional experience</Reveal>
      <div>
        <ol className="timeline">
          {experience.roles.filter(role => role.details).map(role => {
            const [title, company] = role.title.split(' · ');
            const heading = <><strong>{company}</strong><span>{title}</span></>;
            return (
              <li key={company}>
                {role.responsibilities ? (
                  <details open>
                    <summary>{heading}</summary>
                    <p className="muted">{role.details}</p>
                    {role.skills && (
                      <div className="chips">
                        {role.skills.map(skill => <span className="chip" key={skill}>{skill}</span>)}
                      </div>
                    )}
                    <ul>{role.responsibilities.map(task => <li key={task}>{task}</li>)}</ul>
                  </details>
                ) : heading}
              </li>
            );
          })}
        </ol>
        {experience.roles.filter(role => !role.details).map(role => (
          <div key={role.title} className="role-credit">
            <span className="tag">Additional experience</span>
            <p>{role.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
