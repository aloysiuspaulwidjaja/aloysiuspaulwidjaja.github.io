import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

interface CopyButtonProps {
  text: string
  label: string
  copiedLabel?: string
  variant?: 'default' | 'compact' | 'accent'
  className?: string
}

export function CopyButton({
  text,
  label,
  copiedLabel = 'Copied',
  variant = 'default',
  className = '',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const baseStyles =
    variant === 'compact'
      ? 'px-2.5 py-1.5 font-mono text-[11px]'
      : variant === 'accent'
        ? 'px-3.5 py-2 text-xs font-medium'
        : 'px-3.5 py-2 text-xs font-medium'

  const colorStyles = copied
    ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
    : variant === 'accent'
      ? 'border-[#0F766E] bg-[#0F766E] text-white hover:bg-[#115E59]'
      : 'border-[#E5E7EB] bg-white text-[#111827] hover:border-[#0F766E] hover:text-[#0F766E]'

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 rounded-md border transition-colors duration-150 ${baseStyles} ${colorStyles} ${className}`}
    >
      {copied ? <Check className="h-3.5 w-3.5 shrink-0" /> : <Copy className="h-3.5 w-3.5 shrink-0" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  )
}
