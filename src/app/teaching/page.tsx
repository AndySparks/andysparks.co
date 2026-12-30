import { sharing } from "@/lib/sharing";
import { AskingStrangers } from "./AskingStrangers";
import library from "../../../public/images/redwood-study.webp";
import campus from "../../../public/images/campus.webp";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/Container";
import "../../styles/teaching.css";

export const metadata: Metadata = {
  title: "Startup Lab: Validate at The Ohio State University",
  description: "Curious about starting a company? Spend fourteen weeks at Ohio State figuring out whether you’d like the work. You can come to the first class without an idea.",
  ...sharing("/teaching", "teaching"),
};

type Session = {
  id: string;
  title: string;
  prompt: string;
  slides?: string;
};

// Keep published IDs stable. Only add slides when a public copy is ready.
const sessions: Session[] = [
  { id: "01", title: "What is entrepreneurship?", prompt: "Start an idea journal. Bring three things you’ve noticed to the next class." },
  { id: "02", title: "Is this for me?", prompt: "Rank thirteen things you want out of a career. How well does starting a company fit the life you want?" },
  { id: "03", title: "Where ideas come from", prompt: "Write down what would have to be true for your favorite idea to work." },
  { id: "04", title: "Who has the problem?", prompt: "Pick one group of people who have it. Write down ten real names. Resist the temptation to email them just yet." },
  { id: "05", title: "Collect five no’s", prompt: "You have six minutes to draft an email to one person on your list. Make five requests before Wednesday. Count the no’s, even if you get none. Bring the email and your tally to lab." },
  { id: "06", title: "The first three conversations", prompt: "Interview three people on your list who aren’t friends. Keep notes on each conversation. Ask one person if you can shadow them." },
  { id: "07", title: "Back to the list", prompt: "Compare your notes. Did you talk to three people with the same problem? Who else would you call now? Cross one name off your original list or add one. Explain why." },
];

const ohioState = "https://keenan.osu.edu/startup-activities/buildx";

export default function Teaching() {
  return (
    <article className="teaching">
      <Container wide>
        <header className="course-cover">
          <p className="course-label">The Ohio State University <a href="#details">Spring 2027 ↓</a></p>
          <h1>Startup Lab<span className="sr-only">:</span> <strong>Validate</strong></h1>
          <Image className="campus" src={campus} sizes="(max-width: 1080px) 92vw, 1000px" alt="" priority />
          <nav aria-label="Course shortcuts">
            <a href="#details">Course details</a>
            <a href="#exercise">Try a lesson</a>
            <a href="#library">How I built the class</a>
            <a href="#sessions">Sessions</a>
            <a href="#faq">FAQ</a>
            <a href="#interest">Enrollment</a>
          </nav>
        </header>

        <section className="course-spread course-intro">
          <h2>Suppose your idea works. <em>Do you want the job?</em></h2>
          <div>
            <p>You don’t need a business idea to take Validate. It’s enough to wonder whether you’d like running a business.</p>
            <p>In our second class, I’ll give you four minutes to rank thirteen
              things you might want out of a career. Where does getting to call
              the shots fall on your list? Above making a lot of money? Above
              having time for the people you love?</p>
            <p>Now imagine your first year running a company. How much of what’s at the top of your list would you get?</p>
            <p>We’ll also find an idea worth testing. You’ll meet people you think
              have the problem, find out what they already spend to solve it,
              and estimate how many other people might pay for a better way.</p>
            <p>What would convince you this idea is worth years of your life?
              What would convince you to walk away?</p>
          </div>
        </section>

        <section id="details" className="course-spread course-details">
          <div>
            <h2>Course details</h2>
            <p>Open to all Ohio State students.</p>
            <a href="#interest">Enrollment information ↓</a>
          </div>
          <dl>
            <dt>Course</dt><dd>BUSADM 4510.02</dd>
            <dt>Credits</dt><dd>3</dd>
            <dt>Semester</dt><dd>Spring 2027</dd>
            <dt>Dates</dt><dd>January 11 – April 26</dd>
            <dt>Time</dt><dd>Mon &amp; Wed, 3:55–5:15 p.m. Eastern</dd>
            <dt>Where</dt><dd>Pomerene Hall</dd>
            <dt>Monday</dt><dd>Lecture with Andy Sparks</dd>
            <dt>Wednesday</dt><dd>Lab with the Build class</dd>
            <dt>Prerequisites</dt><dd>None</dd>
          </dl>
        </section>
      </Container>

      <section id="exercise" className="course-exercise">
        <Container wide>
          <AskingStrangers />
        </Container>
      </section>

      <Container wide>
        <section id="library" className="course-library course-spread">
          <div>
            <h2>How I built this class</h2>
            <p>Some of what I’ll teach you I learned starting companies, often
              by getting things wrong. Some I learned from friends and from
              2,000+ hours coaching 50+ founders.</p>
            <p>Then there’s my library. I scanned more than 500 books by hand
              and converted them to Markdown so I could search them all at once.
              Now I can ask the whole shelf a question.</p>
            <p>For our class on interviewing customers, here’s what I took
              from reading Rob Fitzpatrick and Teresa Torres together.</p>
            <p><strong>Bring three questions. Be willing to spend the whole
              conversation on the first one.</strong></p>
          </div>
          <Image
            src={library}
            sizes="(max-width: 720px) 92vw, 500px"
            alt="A writer works at a laptop in a lamplit study with two stories of books and a tall window overlooking redwoods."
          />
        </section>

        <section id="sessions" className="course-sessions">
          <h2>The first seven lectures</h2>
          <p>Use Carmen for assignments and schedule changes.</p>
          <ol>
            {sessions.map(({ id, title, prompt, slides }) => (
              <li key={id} id={`session-${id}`}>
                <a className="course-number" href={`#session-${id}`} aria-label={`Link to session ${id}`}>{id}</a>
                <h3>{title}</h3>
                <div>
                  <p>{prompt}</p>
                  {slides && <a href={slides}>Session {id} slides (PDF)</a>}
                  {id === "05" && <a href="#exercise">Try asking strangers ↑</a>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="course-faq" id="faq">
          <h2>Frequently asked questions</h2>
          <dl>
            <div>
              <dt>Can I take this without an idea?</dt>
              <dd>Yes. Absolutely. If you’re even remotely curious about what it’s
                like to start, run, and own a business, I’d love to have you in class.</dd>
            </div>
            <div>
              <dt>What if I’m not a business major?</dt>
              <dd>Any Ohio State student can take Validate. One of the first things
                I’ll ask you is what you notice that other people miss. I’d love to
                hear what you’ve noticed in your corner of campus.</dd>
            </div>
            <div>
              <dt>What will I do outside of class?</dt>
              <dd>Morning Pages, written by hand, are a cornerstone of the class.
                My professor Artie Isaac assigned them to me when I was a student
                here. Write about the same problem enough mornings in a row and
                eventually you get so bored with yourself you do something about it.
                You’ll also interview three people about a problem you’d like to solve. None of them can be a friend.</dd>
            </div>
            <div>
              <dt>I’m already working on something. Should I take Validate or Build?</dt>
              <dd>If you’re still figuring out who needs what you’re making, start with
                Validate. If you’ve tested the idea and you’re ready to build it,{" "}
                <a href={ohioState}>compare the two courses at Ohio State</a>.</dd>
            </div>
            <div>
              <dt>What if I decide I don’t want to start a company?</dt>
              <dd>If you figure out in fourteen weeks that you’d rather spend the next
                ten years doing something else, I’d call that a good use of a semester.</dd>
            </div>
          </dl>
        </section>

        <section className="course-spread course-end" id="interest">
          <h2>Interested in taking Validate?</h2>
          <div>
            <p>On Ohio State’s BuildX page, find <strong>Startup Lab: Validate</strong> and choose <strong>“I’m interested.”</strong> You’ll still need to register separately for BUSADM 4510.02.</p>
            <a data-course-interest="" href={ohioState}>Find Validate at Ohio State ↗</a>
          </div>
        </section>
      </Container>
    </article>
  );
}
