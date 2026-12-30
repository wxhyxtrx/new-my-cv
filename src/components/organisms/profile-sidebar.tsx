import { entries, profile, projects } from '@/data/content'
import { imageUrl } from '@/lib/images'

const facts = [
  { label: 'Birthday', value: profile.birthday },
  { label: 'Location', value: profile.location },
]

export function ProfileSidebar() {
  return (
    <aside
      aria-label="Profile and projects"
      className="flex flex-col gap-3 rounded-card bg-side p-5.5 md:grid md:grid-cols-3 lg:flex"
    >
      <div className="col-span-full mb-1.5 flex items-center gap-3.5 border-b pb-4.5">
        <span
          aria-hidden="true"
          className="grid size-13 shrink-0 place-items-center rounded-[14px] bg-secondary font-semibold text-foreground"
        >
          {profile.initials}
        </span>
        <div>
          <strong className="block font-medium text-foreground">{profile.shortName}</strong>
          <span className="text-[.9375rem]">{profile.role}</span>
        </div>
      </div>
      <dl className="col-span-full grid gap-3 md:grid-cols-2 lg:grid-cols-1">
        {facts.map(({ label, value }) => (
          <div key={label} className="rounded-xl bg-secondary px-4 py-3 text-[.9375rem]">
            <dt className="text-[.8125rem]">{label}</dt>
            <dd className="mt-0.5 text-foreground">{value}</dd>
          </div>
        ))}
      </dl>
      <h2 className="col-span-full mt-3 text-[.9375rem] font-normal text-muted-foreground">My projects</h2>
      {projects.map(({ id, short, pictures: [cover] }) => (
        <a key={id} href={`#${id}`} className="group block rounded-2xl bg-card p-4 no-underline">
          <img
            src={imageUrl(cover.file)}
            width={cover.width}
            height={cover.height}
            alt=""
            className="mb-3 aspect-[16/6] h-auto w-full rounded-lg object-cover object-left-top"
          />
          <strong className="block text-[1.0625rem] font-medium group-hover:underline">
            {entries.find((entry) => entry.id === id)!.name}
          </strong>
          <small className="text-sm">{short}</small>
        </a>
      ))}
    </aside>
  )
}
