import Reveal from "./Reveal";
import Signature from "./Signature";

export default function SignOff() {
  return (
    <section id="contact" aria-label="Sign off" className="scroll-mt-16 pb-6 pt-2">
      <div className="shell">
        <Reveal>
          <Signature />
        </Reveal>
      </div>
    </section>
  );
}
