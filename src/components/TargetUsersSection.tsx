import { Briefcase, Building2, Hospital, Landmark, Users } from 'lucide-react';
import { GENERATED_IMAGES, TARGET_USERS, TargetUserGroup } from '../data/queuelessData';
import { SmartImage } from './SmartImage';

function TargetIcon({ name }: { name: TargetUserGroup['iconName'] }) {
  const cls = 'w-5 h-5 text-[#146A62]';
  switch (name) {
    case 'hospital':
      return <Hospital className={cls} strokeWidth={1.9} />;
    case 'landmark':
      return <Landmark className={cls} strokeWidth={1.9} />;
    case 'building':
      return <Building2 className={cls} strokeWidth={1.9} />;
    case 'briefcase':
      return <Briefcase className={cls} strokeWidth={1.9} />;
    case 'users':
      return <Users className={cls} strokeWidth={1.9} />;
  }
}

export function TargetUsersSection() {
  return (
    <section id="target-users" className="bg-[#EEF2EA] py-20 sm:py-24 border-b border-[#C9D3CE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#146A62] mb-3">Target Users</p>
          <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-bold tracking-[-0.025em] text-[#146A62] text-balance">
            Built for institutions that serve crowds and the people who visit them.
          </h2>
        </div>

        {/* Paired editorial photography above clean sector rows */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <figure className="overflow-hidden rounded-2xl border border-[#C9D3CE] bg-[#FCFDF9]">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#DBE2DE]">
              <SmartImage
                src={GENERATED_IMAGES.clinic}
                alt="Calm modern clinic lounge where a visitor checks their phone comfortably"
                fallbackTitle="Hospitals and Clinics"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="px-6 py-4 text-sm text-[#2D3D3A]">
              <span className="font-semibold text-[#146A62]">Hospitals and Clinics</span>
              <span aria-hidden="true" className="mx-2 text-[#A8B7B1]">·</span>
              Calmer waiting rooms for patients and staff
            </figcaption>
          </figure>

          <figure className="overflow-hidden rounded-2xl border border-[#C9D3CE] bg-[#FCFDF9]">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#DBE2DE]">
              <SmartImage
                src={GENERATED_IMAGES.serviceCenter}
                alt="Organized modern banking and citizen service center interior with frosted glass counters"
                fallbackTitle="Banks and Service Centers"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="px-6 py-4 text-sm text-[#2D3D3A]">
              <span className="font-semibold text-[#146A62]">Banks, Offices &amp; Service Centers</span>
              <span aria-hidden="true" className="mx-2 text-[#A8B7B1]">·</span>
              Structured queues for everyday visits
            </figcaption>
          </figure>
        </div>

        {/* Clean 5-group target user grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {TARGET_USERS.map((group) => (
            <div
              key={group.id}
              className="bg-[#FCFDF9] rounded-2xl p-6 border border-[#C9D3CE] flex flex-col"
            >
              <div className="w-10 h-10 rounded-xl bg-[#E6F0EC] flex items-center justify-center mb-4">
                <TargetIcon name={group.iconName} />
              </div>
              <h3 className="font-[var(--font-display)] text-base font-bold leading-snug text-[#146A62]">
                {group.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#2D3D3A]">
                {group.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
