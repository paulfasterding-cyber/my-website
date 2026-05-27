import { addPropertyControls, ControlType } from "framer"
import { colors } from "../../tokens/colors"
import { typography } from "../../tokens/typography"
import { spacing } from "../../tokens/spacing"

interface HeroProps {
  headline: string
  subline: string
  ctaText: string
  ctaUrl: string
}

export function Hero({
  headline = "Deine Überschrift hier",
  subline = "Dein Untertitel kommt hierhin",
  ctaText = "Jetzt starten",
  ctaUrl = "#",
}: HeroProps) {
  return (
    <section
      style={{
        backgroundColor: colors.secondary,
        padding: `${spacing.xxxl} ${spacing.xl}`,
        textAlign: "center",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <h1
        style={{
          fontFamily: typography.fontSans,
          fontSize: typography.size3xl,
          fontWeight: typography.weightBold,
          color: colors.white,
          margin: `0 0 ${spacing.lg} 0`,
          maxWidth: "800px",
        }}
      >
        {headline}
      </h1>
      <p
        style={{
          fontFamily: typography.fontSans,
          fontSize: typography.sizeLg,
          fontWeight: typography.weightNormal,
          color: colors.gray400,
          margin: `0 0 ${spacing.xl} 0`,
          maxWidth: "600px",
        }}
      >
        {subline}
      </p>
      <a
        href={ctaUrl}
        style={{
          backgroundColor: colors.primary,
          color: colors.white,
          fontFamily: typography.fontSans,
          fontSize: typography.sizeMd,
          fontWeight: typography.weightMedium,
          padding: `${spacing.md} ${spacing.xl}`,
          borderRadius: "8px",
          textDecoration: "none",
          display: "inline-block",
        }}
      >
        {ctaText}
      </a>
    </section>
  )
}

addPropertyControls(Hero, {
  headline: { type: ControlType.String, title: "Headline" },
  subline: { type: ControlType.String, title: "Subline" },
  ctaText: { type: ControlType.String, title: "CTA Text" },
  ctaUrl: { type: ControlType.String, title: "CTA URL" },
})
