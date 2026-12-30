import { Button } from '@/components/atoms/button'
import { GitHubIcon, LinkedInIcon, MailIcon } from '@/components/atoms/icons'

type Props = { github: string; linkedin: string; email: string; labeled?: boolean }

export function SocialLinks({ github, linkedin, email, labeled = false }: Props) {
  const links = [
    { label: 'GitHub', href: github, icon: <GitHubIcon /> },
    { label: 'LinkedIn', href: linkedin, icon: <LinkedInIcon /> },
    { label: 'Email', href: `mailto:${email}`, icon: <MailIcon /> },
  ]
  return links.map(({ label, href, icon }) => (
    <Button key={label} asChild variant={labeled ? 'outline' : 'icon'}>
      <a href={href} aria-label={labeled ? undefined : label} title={labeled ? undefined : label}>
        {icon}
        {labeled && label}
      </a>
    </Button>
  ))
}
