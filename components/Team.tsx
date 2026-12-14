import { Linkedin } from 'lucide-react';
import Image from 'next/image';
import { team } from '@/lib/team';

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

// The founders behind Veleads, so visitors know who will run their outreach.
export function Team() {
  return (
    <section id="team" aria-labelledby="team-title" className="pb-16 md:pb-28">
      <div className="container-page flex flex-col gap-10">
        <div data-reveal className="flex flex-col gap-4">
          <span className="eyebrow text-brand-text">Our team</span>
          <h2 id="team-title" className="heading-1 max-w-[40rem]">
            The people <span className="text-brand-text">running your outreach.</span>
          </h2>
          <p className="max-w-[40rem] text-text-secondary">
            No account managers in between. You work directly with the founders who build and run your campaigns.
          </p>
        </div>

        <ul className="grid gap-3 md:grid-cols-2">
          {team.map((person) => (
            <li
              key={person.name}
              data-reveal
              className="flex flex-col gap-6 rounded-xl border border-border bg-surface p-7 md:p-8"
            >
              <div className="flex items-center gap-4">
                {person.image ? (
                  <Image
                    src={person.image}
                    alt=""
                    width={72}
                    height={72}
                    className="h-16 w-16 shrink-0 rounded-full object-cover md:h-[72px] md:w-[72px]"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="heading-4 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-subtle text-brand-text md:h-[72px] md:w-[72px]"
                  >
                    {initials(person.name)}
                  </span>
                )}
                <div className="flex flex-col gap-0.5">
                  <h3 className="heading-4">{person.name}</h3>
                  <span className="text-sm text-text-muted">{person.role}</span>
                </div>
              </div>
              <p className="text-text-secondary">{person.bio}</p>
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 self-start text-sm font-medium text-text transition-colors hover:text-brand-text"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                {person.name.split(' ')[0]} on LinkedIn
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
