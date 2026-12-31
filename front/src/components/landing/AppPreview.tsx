import './AppPreview.css'
import Button from '../common/Button'
import Handwriting from '../common/Handwriting'
import Polaroid from '../deco/Polaroid'
import Stamp from '../deco/Stamp'
import Label from '../deco/Label'
import Sticker from '../deco/Sticker'
import { previewStats, previewDays } from '../../data/landing'

export default function AppPreview() {
    return (
        <div className='container'>
        <div className="app-preview-wrap">

        </div>
        <div className="app-preview">
            <div className="app-preview__bar">
            <span className="app-preview__dots" aria-hidden="true">
                <i />
                <i />
                <i />
            </span>
            <span className="app-preview__url">
                picstory.app
            </span>
            </div>
            <div className="app-preview__body">
            <div className="app-preview__head">
                <h2>2026년 12월</h2>
                <Button size='sm'>+오늘 기록하기</Button>
            </div>
            <ul className="app-preview__stats">
                {previewStats.map((stat) => (
                <li key={stat.label}>
                    <small>{stat.label}</small>
                    <strong>
                    {stat.value} {stat.memo}
                    </strong>
                </li>
                ))}
            </ul>
            <ul className="app-preview__calendar">
                {previewDays.map((d) => (
                <li key={d.day}
                    style={d.color ? { background: `var(--pastel-${d.color})` } : undefined}
                >
                    {d.day}
                </li>
                ))}
            </ul>
            </div>

        </div>
        </div>
    )
}