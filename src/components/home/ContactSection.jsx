import { ArrowUpRight, Mail } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { HomeSection } from './HomeSection'

const CHANNEL_ICONS = {
  email: Mail,
  github: FaGithub,
  linkedin: FaLinkedinIn,
}

export function ContactSection({ contact }) {
  return (
    <HomeSection id="contato" eyebrow={contact.eyebrow} className="py-12 sm:py-14 lg:py-16">
      <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="lg:col-span-6">
          <h2 className="text-ink text-3xl font-semibold tracking-tight sm:text-4xl">{contact.heading}</h2>
          <p className="text-muted mt-4 max-w-md text-base leading-relaxed">{contact.supporting}</p>
        </div>

        <div className="lg:col-span-6">
          <div className="divide-line/80 border-line/80 bg-surface divide-y rounded-lg border">
            {contact.channels.map((channel) => {
              const Icon = CHANNEL_ICONS[channel.id] ?? Mail
              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noreferrer' : undefined}
                  className="group hover:bg-surface-elevated focus-visible:ring-brand/60 flex items-center justify-between gap-4 px-5 py-4 transition-colors first:rounded-t-lg last:rounded-b-lg focus:outline-none focus-visible:ring-2"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <Icon className="text-subtle group-hover:text-brand h-4 w-4 shrink-0 transition-colors" />
                    <div className="min-w-0">
                      <p className="text-subtle font-mono text-[11px] uppercase">{channel.label}</p>
                      <p className="text-ink truncate text-sm font-medium">{channel.value}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="text-subtle group-hover:text-brand h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </HomeSection>
  )
}
