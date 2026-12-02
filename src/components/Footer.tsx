import { MapPin, Mail, Linkedin, BookOpen, Rocket, MessageCircle } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { useLanguage } from "@/i18n/LanguageContext";
import Legal500Text from "@/components/Legal500Text";
import {
  CANONICAL_ADDRESS,
  EMAIL,
  WHATSAPP_URL,
  LINKEDIN_URL,
  

  UEN,
  REGULATORY_BLURB,
  LEGAL_DISCLAIMER,
  LEGAL_ENTITY,
} from "@/config/business";

const singaporePillars: { label: string; to: string }[] = [
  { label: "Singapore Space Law", to: "/singapore-space-law" },
  { label: "Singapore AI Governance", to: "/singapore-ai-governance" },
  { label: "Singapore Employment Law", to: "/singapore-employment-law" },
  { label: "Restructuring & Insolvency", to: "/singapore-restructuring-insolvency" },
  { label: "Aviation Law", to: "/singapore-aviation-law" },
  { label: "Aviation Finance & Leasing", to: "/industry/aviation" },
  { label: "Marine & Offshore Renewables", to: "/industry/marine-offshore-renewables" },
  { label: "Robotics Law", to: "/singapore-robotics-law" },
  { label: "Alternative Energy", to: "/singapore-alternative-energy-law" },
  { label: "Fractional General Counsel", to: "/industry/fractional-gc" },
  { label: "All Topics", to: "/topics" },
];

const Footer = () => {
  const { t, language } = useLanguage();
  const year = new Date().getFullYear();

  const resources = [
    { label: language === "zh" ? "课程与培训" : "Courses & Training", href: "/courses" },
    { label: "Beyond Precedent", href: "/beyond-precedent" },
    { label: language === "zh" ? "《高飞亚洲》电子书" : "Ascending Asia (AAM Guide)", href: "/ascending-asia" },
    { label: language === "zh" ? "战略商业咨询" : "Strategic Business Advisory", href: "#" },
    { label: language === "zh" ? "行业洞察通讯" : "Industry Insights Newsletter", href: "#" },
    { label: language === "zh" ? "演讲活动" : "Speaking Engagements", href: "#" },
    { label: language === "zh" ? "法律出版物" : "Legal Publications", href: "#" },
  ];

  return (
    <footer className="bg-secondary/30 border-t border-border/30">
      <div className="max-w-6xl mx-auto container-padding">
        <div className="py-16">
          <div className="grid lg:grid-cols-4 gap-12">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-serif font-bold text-foreground mb-1">Beyond Horizons by Bethel Chambers LLC</h3>
                <div className="teal-line mt-3" />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">Singapore law practice — cross-border counsel across aviation finance, fractional GC, employment, AI governance, and robotics.</p>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p>Hui Ling Teo is ranked Band 3 for Aviation: Finance in Singapore by Chambers Asia-Pacific 2026.</p>
                <p><Legal500Text text="Hui Ling Teo — Legal 500 Asia Pacific 2026, Next Generation Partner, Asset Finance (Singapore)." /></p>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-sm font-sans uppercase tracking-wider text-accent">Practice Areas</h4>
              <ul className="space-y-2">
                {singaporePillars.map((p) => (
                  <li key={p.to}>
                    <Link to={p.to} className="text-xs text-muted-foreground hover:text-accent transition-smooth">
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-sm font-sans uppercase tracking-wider text-accent">{t("footer.resources")}</h4>
              <ul className="space-y-2">
                {resources.map((r, i) => (
                  <li key={i}>
                    {r.href.startsWith("/") ? (
                      <Link to={r.href} className="text-xs text-muted-foreground hover:text-accent transition-smooth flex items-center">
                        <BookOpen className="h-3 w-3 mr-2" />{r.label}
                      </Link>
                    ) : (
                      <a href={r.href} className="text-xs text-muted-foreground hover:text-accent transition-smooth flex items-center">
                        <BookOpen className="h-3 w-3 mr-2" />{r.label}
                      </a>
                    )}
                  </li>
                ))}

              </ul>
            </div>


            <div className="space-y-6">
              <h4 className="text-sm font-sans uppercase tracking-wider text-accent">{t("footer.contactLabel")}</h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <MapPin className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-muted-foreground">{CANONICAL_ADDRESS}</div>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-accent" />
                  <a href={`mailto:${EMAIL}`} className="text-xs text-muted-foreground hover:text-accent transition-smooth">{EMAIL}</a>
                </div>
                <div className="flex items-center space-x-2">
                  <MessageCircle className="h-4 w-4 text-accent" />
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-accent transition-smooth">{t("footer.chatWhatsApp")}</a>
                </div>
                <div className="flex items-center space-x-2">
                  <Linkedin className="h-4 w-4 text-accent" />
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-accent transition-smooth">{t("footer.connectLinkedIn")}</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-border/30" />

        {/* Regulatory / compliance block */}
        <div className="py-8 space-y-4">
          <p className="text-xs text-muted-foreground leading-relaxed text-center md:text-left">
            {REGULATORY_BLURB} UEN: {UEN}. Registered office: {CANONICAL_ADDRESS}.
          </p>
          <p className="text-xs text-muted-foreground/80 leading-relaxed italic text-center md:text-left">
            {LEGAL_DISCLAIMER}
          </p>
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 pt-2">
            <div className="text-xs text-muted-foreground">
              © {year} {LEGAL_ENTITY}. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="text-xs text-muted-foreground hover:text-accent transition-smooth">
                {t("footer.privacyPolicy")}
              </Link>
            </div>
          </div>
          <div className="mt-2 flex flex-wrap justify-center gap-6 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1.5"><Rocket className="h-3 w-3 text-accent" /><span>{t("footer.strategicInnovation")}</span></div>
            <div className="flex items-center space-x-1.5"><BookOpen className="h-3 w-3 text-accent" /><span>{t("footer.globalAdvisory")}</span></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
