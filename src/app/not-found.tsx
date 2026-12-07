import Link from "next/link";
import { Charm } from "@/components/ui/Charm";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Page not found · RoboTitans · FTC Team 7006" };

/** 404: in the site's voice, with the way back. */
export default function NotFound() {
  return (
    <main id="main" className="relative flex min-h-svh items-center overflow-hidden bg-brand text-on-brand">
      <div className="shell relative py-24">
        <p className="meta text-highlight">Error 404</p>
        <h1 className="mt-4">
          <span className="h-display block">This part</span>
          <span className="h-display em block pl-[0.6em] text-highlight">isn&rsquo;t on the robot.</span>
        </h1>
        <p className="mt-8 max-w-[30rem] text-lg leading-relaxed text-on-brand-muted">
          The page you were looking for doesn&rsquo;t exist, or it moved. Everything about the RoboTitans is on the
          homepage.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn border-surface bg-surface text-ink hover:border-highlight hover:bg-highlight">
            Back to the homepage <Icon name="arrow-right" />
          </Link>
          <Link href="/#team" className="btn border-on-brand/50 text-on-brand hover:border-on-brand hover:bg-on-brand/10">
            Meet the team
          </Link>
          <Link href="/#outreach" className="btn border-on-brand/50 text-on-brand hover:border-on-brand hover:bg-on-brand/10">
            Our outreach
          </Link>
        </div>
        <Charm name="screwdriver" width={110} rotate={-20} motion="wobble" className="right-[6%] top-16 hidden md:block" />
      </div>
    </main>
  );
}
