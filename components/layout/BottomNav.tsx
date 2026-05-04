'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, FilePlus2 } from 'lucide-react'
import { cn, haptic } from '@/lib/utils'

const tabs = [
  { href: '/',        label: 'Home',  Icon: Home },
  { href: '/booking', label: 'Pesan', Icon: FilePlus2 },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40"
      style={{ paddingBottom: 'var(--safe-bottom)' }}
      aria-label="Navigasi utama"
    >
      <div className="mx-auto max-w-xl px-4 pb-3 pt-2">
        <div className="glass-strong rounded-[28px] p-1.5 border border-white/10 shadow-[0_8px_40px_-12px_rgba(124,58,237,0.4)]">
          <ul className="flex items-stretch gap-1.5">
            {tabs.map(({ href, label, Icon }) => {
              const active = pathname === href || (href !== '/' && pathname.startsWith(href))
              return (
                <li key={href} className="flex-1">
                  <Link
                    href={href}
                    onClick={() => haptic(8)}
                    aria-current={active ? 'page' : undefined}
                    aria-label={label}
                    className={cn(
                      'group relative flex h-14 items-center justify-center gap-2.5 rounded-[22px] px-4',
                      'transition-all duration-300 active:scale-[0.97]',
                      active
                        ? 'bg-gradient-to-br from-purple-500/30 via-cyan-500/20 to-pink-500/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] text-white'
                        : 'text-white/60 hover:text-white/90 hover:bg-white/5',
                    )}
                  >
                    {active && (
                      <span
                        aria-hidden
                        className="absolute inset-0 rounded-[22px] bg-gradient-to-br from-purple-500/0 via-cyan-500/10 to-pink-500/0 opacity-60 blur-xl"
                      />
                    )}
                    <Icon
                      size={22}
                      strokeWidth={active ? 2.4 : 2}
                      className={cn('relative z-10 transition-transform', active && 'drop-shadow-[0_0_8px_rgba(124,58,237,0.6)]')}
                    />
                    <span className={cn(
                      'relative z-10 text-sm font-semibold tracking-tight',
                      active && 'gradient-text',
                    )}>
                      {label}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </nav>
  )
}
