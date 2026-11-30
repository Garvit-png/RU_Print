"use client";

import { useState, useEffect } from "react";
import { AlertTriangle, ArrowLeft, Users, MessageSquare, CheckCircle2, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function TownHallPage() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "why", "how", "feedback", "commitment"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="/" className="flex items-center gap-2 mr-6">
            <ArrowLeft className="h-5 w-5" />
            <span className="font-semibold">Back to Menu</span>
          </Link>
          <nav className="flex gap-6 text-sm flex-1 overflow-x-auto">
            {[
              { id: "about", label: "About" },
              { id: "why", label: "Why Town Hall?" },
              { id: "how", label: "How It Works" },
              { id: "feedback", label: "Feedback" },
              { id: "commitment", label: "Our Commitment" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`whitespace-nowrap transition-colors hover:text-foreground ${
                  activeSection === item.id
                    ? "text-foreground font-semibold border-b-2 border-primary"
                    : "text-muted-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-4xl py-8 px-4 space-y-16">
        {/* Hero Section */}
        <section id="about" className="space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="h-10 w-10 text-orange-500" />
            <h1 className="text-4xl font-bold">About Town Hall</h1>
          </div>
          
          <div className="p-6 rounded-xl bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30">
            <h2 className="text-2xl font-bold text-primary mb-4">
              Your Campus. Your Voice. Your Council.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Town Hall is Rishihood University's central platform for student voices, ideas, feedback, and concerns. 
              It is an initiative by the Rishihood University Learners' Council (RULC) to create a structured and 
              transparent channel of communication between learners and the university administration.
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-foreground leading-relaxed">
              We believe that a better campus is built when learners are heard, concerns are acknowledged, and 
              meaningful suggestions turn into action.
            </p>
            <p className="text-foreground leading-relaxed">
              Town Hall is not just a platform to raise complaints. It is a space to share ideas, discuss challenges, 
              seek clarity, and actively contribute towards improving the overall university experience.
            </p>
          </div>
        </section>

        {/* Why Town Hall */}
        <section id="why" className="space-y-6">
          <div className="flex items-center gap-3">
            <Users className="h-8 w-8 text-primary" />
            <h2 className="text-3xl font-bold text-primary">Why Town Hall?</h2>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            Every learner experiences the university differently. Whether it concerns academics, campus infrastructure, 
            hostel facilities, food services, student activities, or everyday campus operations, individual experiences 
            can help identify areas that need attention.
          </p>

          <p className="text-foreground leading-relaxed">
            Town Hall aims to bring these voices together and ensure that important concerns do not remain unheard 
            or unaddressed.
          </p>

          <div className="bg-muted/50 rounded-lg p-6 space-y-3">
            <h3 className="font-semibold text-lg text-foreground mb-4">Our objectives are to:</h3>
            <ul className="space-y-3">
              {[
                "Provide learners with an accessible channel to raise concerns and share suggestions.",
                "Establish structured communication between learners, RULC, and university authorities.",
                "Identify recurring issues and areas that require institutional attention.",
                "Encourage constructive dialogue and collaborative problem-solving.",
                "Track the progress of concerns and communicate updates wherever possible.",
                "Build a culture of transparency, accountability, and collective responsibility.",
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-primary mt-1">•</span>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How It Works */}
        <section id="how" className="space-y-6">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-8 w-8 text-primary" />
            <h2 className="text-3xl font-bold text-primary">How It Works</h2>
          </div>

          <div className="space-y-6">
            {[
              {
                title: "1. Raise Your Voice",
                desc: "Submit an issue, share an idea, provide feedback, or ask a question through the Town Hall portal.",
              },
              {
                title: "2. Council Review",
                desc: "The Learners' Council reviews submissions, understands the concerns, identifies recurring issues, and categorises them for further action.",
              },
              {
                title: "3. Coordination with Authorities",
                desc: "Relevant matters are taken up with the concerned university departments and authorities for discussion, clarification, and possible solutions.",
              },
              {
                title: "4. Follow-up and Updates",
                desc: "The Council follows up on submitted concerns and tracks their progress. Updates are shared as information becomes available.",
              },
              {
                title: "5. Town Hall Discussions",
                desc: "Important concerns, ongoing initiatives, university updates, and student suggestions can be discussed through Town Hall interactions involving learners, Council representatives, and university authorities.",
              },
            ].map((step, i) => (
              <div key={i} className="border-l-4 border-primary pl-6 py-2">
                <h3 className="font-bold text-lg text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What Happens to Your Feedback */}
        <section id="feedback" className="space-y-6">
          <div className="flex items-center gap-3">
            <MessageSquare className="h-8 w-8 text-primary" />
            <h2 className="text-3xl font-bold text-primary">What Happens to Your Feedback?</h2>
          </div>

          <p className="text-foreground leading-relaxed">
            Every submission deserves appropriate attention. Depending on its nature, a submission may be:
          </p>

          <div className="grid gap-4">
            {[
              { status: "Under Review", desc: "Being examined by the Council.", color: "blue" },
              { status: "Forwarded to Department", desc: "Shared with the relevant university department.", color: "yellow" },
              { status: "Action in Progress", desc: "Steps towards addressing the concern are underway.", color: "orange" },
              { status: "Resolved", desc: "The reported concern has been addressed.", color: "green" },
              { status: "Not Feasible", desc: "The proposed action cannot be undertaken, with an explanation wherever available.", color: "gray" },
            ].map((item, i) => (
              <div key={i} className={`p-4 rounded-lg border-l-4 border-${item.color}-500 bg-${item.color}-500/10`}>
                <h3 className="font-bold text-foreground mb-1">{item.status}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed italic">
            Please note that submitting a concern does not guarantee a particular outcome or immediate resolution. 
            Some matters may require additional discussion, approvals, resources, or time.
          </p>
        </section>

        {/* Our Commitment */}
        <section id="commitment" className="space-y-6 pb-16">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-8 w-8 text-primary" />
            <h2 className="text-3xl font-bold text-primary">Our Commitment</h2>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30 space-y-4">
            <p className="text-foreground leading-relaxed">
              Town Hall is built on a simple belief: student feedback should lead to meaningful conversations, and 
              meaningful conversations should lead to action wherever possible.
            </p>

            <p className="text-foreground leading-relaxed">
              We are committed to listening without prejudice, representing concerns responsibly, following up 
              consistently, and keeping learners informed about progress.
            </p>

            <p className="text-xl font-bold text-primary text-center py-4">
              Speak up. Share your ideas. Be a part of the change.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center pt-6">
            <a
              href="https://townhall-ruddy.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              Raise an Issue
            </a>
            <a
              href="https://townhall-ruddy.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg border border-primary text-primary font-semibold hover:bg-primary/10 transition-colors"
            >
              Share an Idea
            </a>
            <a
              href="https://townhall-ruddy.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg border border-border text-foreground font-semibold hover:bg-muted transition-colors"
            >
              Track Your Submission
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
