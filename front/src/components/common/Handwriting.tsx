import './Handwriting.css'
import type { ReactNode } from 'react'

interface HandwritingProps {
    children: ReactNode
    color: 'coral' | 'blue' | 'yello' | 'white'
    size?: number
    rotate?: number
    className?: string
}
export default function Handwriting({
    children,
    color='coral',
    size=28,
    rotate=-4,
    className=''

}:HandwritingProps) {
    return (
    <span 
    className={`handwriting handwriting--${color} ${className}`}
    style={{fontSize:size, transform:`rotate(${rotate}deg)`}}
    >
        {children}
    </span>
)
}