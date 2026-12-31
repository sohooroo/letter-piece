import Button from "../common/Button"
import { Lock } from "lucide-react"
import AppPreview from "./AppPreview"
import Sticker from "../deco/Sticker"
import Handwriting from "../common/Handwriting"
import './HeroSection.css'

export default function HeroSection() {
    return (
        <section className="hero">
        <div className="container hero__text">
            <Sticker name="sun" size={64} className="hero__sun" />
            <Sticker name="spark" size={64} className="hero__spark" />
            <h1 className="hero__title">
            <span>
            하루 한 장으로 쌓이는

            </span>
            <span>
            나만의 <b className="hero__pill">다이어리</b>

            </span>
            </h1>
            <div className="hero__memo">
            <Sticker name="arrow" size={56} />
            <Handwriting size={40} rotate={-6}>
                오늘도 한 장!
            </Handwriting>
            </div>
            <div className="hero__buttons">
            <Button to="/signup" size="lg" knob>
                무료로 시작하기
            </Button>
            <Button to="/login" size="lg" variant="outline">
                무료로 시작하기
            </Button>
            </div>
            <p className="hero__caption">
            < Lock size={14} /> 내 기록은 나만 봐요 · 카카오로 3초 가입
            </p>
        </div>
        <AppPreview/>
        </section>
    )
}