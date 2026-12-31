import './Sticker.css'
import type { ReactNode, CSSProperties } from 'react'
import type { StickerName } from '../../types/ui'

const fill = (token: string): CSSProperties => ({ fill: `var(${token})` })

const shape: Record<StickerName, ReactNode> = {
    heart: (
        <path
            d="M24 41s-15-8.6-15-20a8.5 8.5 0 0 1 15-5.5A8.5 8.5 0 0 1 39 21c0 11.4-15 20-15 20z"
            style={fill('--sticker-heart')}
            className="sticker__border"
        />
    ),
    star: (
        <path
            d="M24 5l5.6 12.2 13.4 1.5-10 9 2.8 13.2L24 34.2 12.2 40.9 15 27.7l-10-9 13.4-1.5z"
            style={fill('--sticker-star')}
            className="sticker__border"
        />
    ),
    sun: (
        <>
            <circle cx="24" cy="24" r="9" style={fill('--sticker-sun')} className="sticker__border" />
            <path
                d="M24 4v6M24 38v6M4 24h6M38 24h6M9.9 9.9l4.2 4.2M33.9 33.9l4.2 4.2M9.9 38.1l4.2-4.2M33.9 14.1l4.2-4.2"
                className="sticker__ray"
            />
        </>
    ),
    spark: (
        <path
            d="M24 4c1.2 10.4 5.6 14.8 16 16-10.4 1.2-14.8 5.6-16 16-1.2-10.4-5.6-14.8-16-16 10.4-1.2 14.8-5.6 16-16z"
            style={fill('--sticker-spark')}
        />
    ),
    camera: (
        <>
            <rect x="16" y="8" width="12" height="7" rx="2" style={fill('--sticker-camera')} className="sticker__border" />
            <rect x="5" y="13" width="38" height="27" rx="7" style={fill('--sticker-camera')} className="sticker__border" />
            <circle cx="24" cy="26.5" r="7" fill="#fff" />
            <circle cx="24" cy="26.5" r="4" style={fill('--color-primary')} />
        </>
    ),
    arrow: <path d="M44 8C32 8 18 18 8 36M8 36l1-11M8 36l10-4" className="sticker__line" />
}

interface StickerProps {
    name: StickerName
    size?: number
    rotate?: number
    className?: string
}
export default function Sticker({
    name,
    size = 48,
    rotate = 0,
    className = ''
}: StickerProps) {

    return (
        <svg
        className={`sticker sticker--${name} ${className}`}
        width={size}
        height={size}
        viewBox='0 0 48 48'
        style={{rotate:`${rotate}deg`}}
        aria-hidden="true"
        >
            {shape[name]}

        </svg>
    )
}