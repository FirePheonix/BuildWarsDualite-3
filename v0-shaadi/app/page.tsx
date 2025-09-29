import HeroSearch from "@/components/hero-search"
import { profiles } from "@/lib/mock-profiles"
import { ProfileCard } from "@/components/profile-card"

export default function HomePage() {
  return (
    <div>
      <section className="bg-secondary/40">
        <HeroSearch className="py-8 md:py-12" />
      </section>

      <section className="container mx-auto px-4 py-10 md:py-16">
        <div className="grid gap-3 md:grid-cols-3">
          <div>
            <h2 className="font-serif text-2xl font-semibold">Verified Profiles</h2>
            <p className="text-muted-foreground mt-2">Browse authentic profiles with detailed preferences.</p>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-semibold">Smart Filters</h2>
            <p className="text-muted-foreground mt-2">Narrow down by age, community, education, and more.</p>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-semibold">Private & Secure</h2>
            <p className="text-muted-foreground mt-2">Your privacy comes first with granular controls.</p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-12">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold">Featured Profiles</h2>
          <a className="text-primary hover:underline" href="/search">
            View all
          </a>
        </div>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {profiles.slice(0, 8).map((p) => (
            <ProfileCard key={p.id} profile={p} />
          ))}
        </div>
      </section>

      <section className="bg-secondary/40">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <h3 className="font-serif text-2xl font-semibold text-balance">Ready to start your journey?</h3>
              <p className="text-muted-foreground mt-2">Create your profile and connect with compatible matches.</p>
            </div>
            <div className="flex md:justify-end items-center">
              <a
                className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-primary-foreground"
                href="/auth/signup"
              >
                Create Free Account
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
