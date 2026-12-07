import Link from 'next/link';
import { RevealSection } from '@/components/layout/RevealSection';
import { ProductFooter } from '@/components/product/ProductFooter';
import { LastUpdated } from '@/components/seo/LastUpdated';
import { RelatedPages } from '@/components/seo/RelatedPages';
import { ABOUT_PAGE_FAQS } from '@/data/aboutFaqs';
import { buttonVariants } from '@/components/ui/Button';
import {
  ArrowRight,
  Github,
  Shield,
  Lock,
  Users,
  Zap,
  Code,
  Terminal,
  Mail,
} from 'lucide-react';


export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-sans">
      <nav className="fixed top-0 w-full z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="container-width flex flex-col gap-3 py-3 sm:h-16 sm:flex-row sm:items-center sm:justify-between sm:py-0">
          <Link href="/" className="brand-text hover:opacity-80 transition-opacity">
            <span>Mail</span>
            <span>My</span>
            <span>Certificate</span>
          </Link>

          <div className="flex items-center justify-between gap-3 flex-wrap sm:justify-end">
            <div className="hidden md:flex items-center gap-6 text-sm font-bold text-secondary">
              <Link href="/about" className="hover:text-accent transition-colors">
                About
              </Link>
              <Link href="/contact" className="hover:text-accent transition-colors">
                Contact
              </Link>
              <Link href="/guide" className="hover:text-accent transition-colors">
                Guide
              </Link>
              <Link href="/settings" className="hover:text-accent transition-colors">
                Settings
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="https://github.com/akshatthakur22/MailMyCertficate"
                target="_blank"
                className="flex items-center gap-2 text-sm font-medium text-secondary hover:text-foreground transition-colors px-3 py-2 rounded-lg hover:bg-muted"
              >
                <Github size={16} />
                <span className="hidden sm:inline">GitHub</span>
              </Link>
              <Link
                href="/tool"
                className={buttonVariants({ variant: 'primary', size: 'sm', className: 'shadow-sm' })}
              >
                Open Tool
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 w-full pt-16">
        <section className="relative py-16 md:py-24">
          <div className="absolute inset-0 hero-grid" />
          <div className="relative container-width">
            <RevealSection className="max-w-4xl">
              <nav className="flex items-center gap-2 text-sm text-secondary mb-8" aria-label="Breadcrumb">
                <Link href="/" className="hover:text-foreground transition-colors">
                  Home
                </Link>
                <span>/</span>
                <span className="text-foreground">About</span>
              </nav>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6">
                About MailMyCertificate
              </h1>

              <p className="text-lg md:text-xl text-secondary mb-4 max-w-3xl" data-speakable>
                <strong className="text-foreground">MailMyCertificate</strong> is a free,
                open-source bulk certificate generator built by{' '}
                <strong className="text-foreground">Akshat Thakur</strong>. It turns a template image
                and a participant list into personalized PDF certificates, generated inside your
                browser and delivered through your own Gmail account. It began as a Python script
                written overnight for a college event with more than 300 participants.
              </p>

              <p className="text-secondary mb-6 max-w-3xl leading-relaxed">
                It is maintained as a single-developer open-source project under the MIT licence, not
                a funded product. That shapes every decision on this page: no accounts to create, no
                participant data to upload, no pricing page, and no roadmap promises that depend on
                someone else&apos;s money.
              </p>

              <LastUpdated path="/about" />
            </RevealSection>
          </div>
        </section>

        <section className="py-16 md:py-24 border-t border-border/50">
          <div className="container-width">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 max-w-5xl mx-auto">
              <RevealSection className="space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">The Story</h2>
                <div className="space-y-4 text-secondary leading-relaxed">
                  <p>
                    During a college club event, there were 300+ participants who needed certificates.
                  </p>
                  <p>
                    Google Forms gave messy spreadsheet data. Names, emails, timestamps — plus
                    plenty of unnecessary fields.
                  </p>
                  <p>
                    Existing tools felt frustrating. Canva was too manual. Most tools required
                    uploading participant data or charged per certificate.
                  </p>
                  <p>
                    So a Python script was built overnight. It uploaded blank certificate templates,
                    let you position text with X/Y coordinates, and imported CSV files.
                  </p>
                  <p>
                    Generated PDFs locally. Then SMTP automation to send emails with Gmail
                    app passwords.
                  </p>
                  <p>
                    Realized every organizer faces this same problem. That&apos;s how
                    MailMyCertificate came to be — rebuilt as open source, free, and privacy-first.
                  </p>
                </div>
              </RevealSection>

              <RevealSection delay="reveal-delay-1">
                <div className="bg-muted/30 rounded-2xl p-8 border border-border/50">
                  <div className="space-y-6">
                    <div className="bg-background rounded-lg p-4 border border-border">
                      <div className="flex items-center gap-2 mb-3">
                        <Code size={16} className="text-accent" />
                        <span className="text-sm font-mono text-secondary">participants.csv</span>
                      </div>
                      <pre className="text-xs font-mono text-secondary/70">
                        {`name,email,timestamp
John Doe,john@email.com,2024-03-15
Jane Smith,jane@email.com,2024-03-15
...`}
                      </pre>
                    </div>
                    <div className="bg-background rounded-lg p-4 border border-border">
                      <div className="flex items-center gap-2 mb-3">
                        <Terminal size={16} className="text-accent" />
                        <span className="text-sm font-mono text-secondary">certificate.py</span>
                      </div>
                      <pre className="text-xs font-mono text-secondary/70">
                        {`# Position text at X,Y coordinates
draw_text("John Doe", x=150, y=200)
draw_text("Participation", x=150, y=250)
save_pdf("john_certificate.pdf")`}
                      </pre>
                    </div>
                    <div className="bg-background rounded-lg p-4 border border-border">
                      <div className="flex items-center gap-2 mb-3">
                        <Mail size={16} className="text-accent" />
                        <span className="text-sm font-mono text-secondary">smtp.py</span>
                      </div>
                      <pre className="text-xs font-mono text-secondary/70">
                        {`# Send via Gmail SMTP
server.login(email, password)
server.sendmail(email, recipient, msg)
attach_pdf("john_certificate.pdf")`}
                      </pre>
                    </div>
                  </div>
                </div>
              </RevealSection>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 border-t border-border/50">
          <div className="container-width">
            <RevealSection className="max-w-5xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-12">
                While rebuilding it, I kept a few things non-negotiable.
              </h2>
              <div className="space-y-4 sm:space-y-6 max-w-4xl">
                {[
                  {
                    icon: Lock,
                    title: 'No participant uploads',
                    text: "I didn't want organizers uploading participant data to random servers just to send certificates.",
                  },
                  {
                    icon: Zap,
                    title: 'Runs locally',
                    text: 'Everything runs inside the browser so generation stays fast and private.',
                  },
                  {
                    icon: Users,
                    title: 'Built from a real workflow',
                    text: 'The tool follows the same workflow I originally used during college events and hackathons.',
                  },
                  {
                    icon: Shield,
                    title: 'Less setup, more shipping',
                    text: 'No accounts, no dashboards, no unnecessary setup. Upload, generate, send.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="group bg-muted/20 rounded-lg p-6 border border-border/50 hover:border-border transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                        <item.icon size={16} className="text-accent" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-foreground">{item.title}</h3>
                        <p className="text-secondary leading-relaxed">{item.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </section>

        <section className="py-16 md:py-24 border-t border-border/50">
          <div className="container-width">
            <RevealSection className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">Open Source</h2>
              <p className="text-secondary mb-8 max-w-2xl mx-auto leading-relaxed">
                Tools that handle participant data should be transparent. Every line of code is
                publicly available — inspect how we handle data, verify our privacy claims, or host
                your own version.
              </p>
              <Link
                href="https://github.com/akshatthakur22/MailMyCertficate"
                target="_blank"
                className="inline-flex items-center gap-3 px-6 py-3 bg-accent text-white rounded-xl font-semibold hover:bg-accent/90 transition-colors"
              >
                <Github size={18} />
                View on GitHub
                <ArrowRight size={16} />
              </Link>
            </RevealSection>
          </div>
        </section>

        {/* How the architecture delivers the privacy claim */}
        <section className="py-16 md:py-24 border-t border-border/50" aria-labelledby="about-architecture">
          <div className="container-width">
            <RevealSection className="max-w-4xl mx-auto">
              <h2
                id="about-architecture"
                className="text-2xl md:text-3xl font-bold tracking-tight mb-4"
              >
                How does the local-first architecture actually work?
              </h2>
              <p className="text-secondary leading-relaxed mb-8" data-speakable>
                &quot;Privacy-first&quot; is easy to claim and hard to verify, so here is the
                mechanism rather than the marketing. Three parts of the system matter, and all of
                them are inspectable in the public repository.
              </p>

              <div className="space-y-4">
                {[
                  {
                    heading: 'PDF generation runs in your browser',
                    body: 'Certificates are rendered client-side with pdf-lib inside a Web Worker, which keeps the interface responsive while a batch is processing. Your template image and participant names are never sent anywhere to be composited. The practical consequence: if you disconnect your network after loading the page, generation still completes.',
                  },
                  {
                    heading: 'Participant rows live in IndexedDB on your device',
                    body: 'Imported CSV and Google Sheets data persists locally through Dexie, which is what lets you close the tab mid-batch and pick the session back up. Clearing your browser storage deletes it permanently, because there is no server-side copy to restore from.',
                  },
                  {
                    heading: 'The backend handles Sheets import, email and optional verification',
                    body: 'A small Flask API on Vercel does three jobs. It fetches public Google Sheets and passes the rows straight back to your browser. It handles the Gmail OAuth exchange and send call; it requests gmail.send plus OpenID and profile/email scopes to identify the connected account; it cannot read your inbox or contacts. It receives the message and attachment when you send, and the backend analytics database records the connected account email alongside usage aggregates. If you turn on QR verification, it stores the recipient name, certificate title and issue date so the link can be checked.',
                  },
                  {
                    heading: 'Analytics deliberately exclude participant data',
                    body: 'Google Tag Manager records product events such as which step of the wizard was reached. Participant names, email addresses and template files are never included in an analytics payload.',
                  },
                ].map((item) => (
                  <div
                    key={item.heading}
                    className="bg-muted/20 rounded-lg p-6 border border-border/50"
                  >
                    <h3 className="font-semibold text-foreground mb-2">{item.heading}</h3>
                    <p className="text-secondary leading-relaxed text-sm">{item.body}</p>
                  </div>
                ))}
              </div>

              <p className="text-secondary leading-relaxed mt-8">
                The full technical detail, including what Google receives during OAuth, is written up
                in the{' '}
                <Link href="/privacy-policy" className="text-accent hover:underline">
                  privacy policy
                </Link>
                . If you would rather read code than prose, the repository is the authoritative
                answer.
              </p>
            </RevealSection>
          </div>
        </section>

        {/* Who it is and is not for */}
        <section className="py-16 md:py-24 border-t border-border/50" aria-labelledby="about-who-for">
          <div className="container-width">
            <RevealSection className="max-w-4xl mx-auto">
              <h2 id="about-who-for" className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
                Who is MailMyCertificate for?
              </h2>
              <p className="text-secondary leading-relaxed mb-8" data-speakable>
                It is built for the person who has to get certificates out of the door after an event
                has already finished, usually without a budget and usually in a hurry.
              </p>

              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">A good fit</h3>
                  <ul className="space-y-2 text-secondary text-sm list-disc pl-5">
                    <li>Hackathon and tech-fest organizers issuing winner and participation batches</li>
                    <li>College clubs and student societies with no software budget</li>
                    <li>Workshop, bootcamp and webinar hosts collecting sign-ups via Google Forms</li>
                    <li>NGOs and non-profits running training or volunteer programmes</li>
                    <li>Teams who cannot upload participant personal data to a third-party vendor</li>
                    <li>Anyone who already has a certificate design and just needs the merge step</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Not a good fit</h3>
                  <ul className="space-y-2 text-secondary text-sm list-disc pl-5">
                    <li>
                      Credentials needing a public verification portal or QR-scannable registry — see
                      the{' '}
                      <Link href="/vs/certifier" className="text-accent hover:underline">
                        Certifier comparison
                      </Link>
                    </li>
                    <li>Enterprise LMS or HR system integration through an API</li>
                    <li>Editing a PDF template directly, since templates are PNG or JPG images</li>
                    <li>Teams needing shared cloud sessions, because sessions are device-local</li>
                    <li>Organisations requiring a vendor contract, SLA or paid support line</li>
                  </ul>
                </div>
              </div>

              <p className="text-secondary leading-relaxed mt-8">
                Being direct about the second column saves you the worse outcome: discovering a
                missing capability the evening before certificates are due.
              </p>
            </RevealSection>
          </div>
        </section>

        {/* Visible FAQ — matches the FAQPage schema emitted by AboutStructuredData */}
        <section className="py-16 md:py-24 border-t border-border/50" aria-labelledby="about-faq">
          <div className="container-width">
            <RevealSection className="max-w-4xl mx-auto">
              <h2 id="about-faq" className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
                Frequently asked questions about the project
              </h2>
              <p className="text-secondary leading-relaxed mb-8">
                These are the questions that arrive most often by email and on GitHub.
              </p>
              <dl className="divide-y divide-border/50 border-t border-border/50">
                {ABOUT_PAGE_FAQS.map((faq) => (
                  <div key={faq.question} className="py-5">
                    <dt className="font-semibold text-foreground mb-2">{faq.question}</dt>
                    <dd className="text-secondary leading-relaxed text-sm" data-speakable>
                      {faq.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </RevealSection>
          </div>
        </section>

        <section className="py-16 md:py-24 border-t border-border/50">
          <div className="container-width">
            <RevealSection className="max-w-3xl mx-auto text-center">
              <blockquote className="text-xl md:text-2xl font-serif text-foreground/90 italic leading-relaxed">
                &quot;I already solved this problem for myself…
                <br className="hidden md:block" />
                then rebuilt it properly for everyone else.&quot;
              </blockquote>
              <p className="mt-4 text-sm text-secondary">
                — Akshat Thakur, creator of MailMyCertificate
              </p>
            </RevealSection>
          </div>
        </section>

        <section className="py-16 md:py-24 border-t border-border/50">
          <div className="container-width">
            <RevealSection className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">About the Developer</h2>
              <div className="space-y-4 text-secondary leading-relaxed">
                <p>
                  MailMyCertificate was created by <strong>Akshat Thakur</strong>, a full-stack software developer focused on building open-source tools, web applications, and platforms that solve real-world problems.
                </p>
                <p>
                  When not developing certificate workflows, Akshat is building <Link href="https://safexam.in" target="_blank" className="text-accent hover:underline">SafeExam</Link> (online examination platform), <Link href="https://calcuzy.app" target="_blank" className="text-accent hover:underline">Calcuzy</Link> (productivity calculator), and supporting <Link href="https://priyasarvutthan.org" target="_blank" className="text-accent hover:underline">Priya Sarv Utthan</Link> (non-profit organization platform).
                </p>
                <p className="pt-2">
                  <Link href="https://akshatt.in" target="_blank" className="inline-flex items-center gap-2 text-accent hover:underline font-medium">
                    View Akshat's portfolio and other projects →
                  </Link>
                </p>
              </div>
            </RevealSection>
          </div>
        </section>

        <RelatedPages pageKey="about" />
      </main>

      <ProductFooter />
    </div>
  );
}
