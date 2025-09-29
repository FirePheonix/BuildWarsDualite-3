import { profiles } from "@/lib/mock-profiles"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"

export default function ProfileDetail({
  params,
}: {
  params: { id: string }
}) {
  const profile = profiles.find((p) => p.id === params.id)
  if (!profile) return notFound()

  return (
    <div className="container mx-auto px-4 py-8 md:py-10">
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="overflow-hidden">
          <div className="relative aspect-[3/4] w-full">
            <Image
              src={profile.photo || "/placeholder.svg?height=640&width=480&query=portrait"}
              alt={`${profile.name} photo`}
              fill
              className="object-cover"
            />
          </div>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h1 className="font-serif text-3xl font-semibold">{profile.name}</h1>
            <p className="text-muted-foreground mt-1">
              {profile.age} yrs • {profile.height}
            </p>

            <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              <div>
                <dt className="text-sm text-muted-foreground">Location</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Education</dt>
                <dd>{profile.education}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Profession</dt>
                <dd>{profile.profession}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Religion</dt>
                <dd>{profile.religion}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Community</dt>
                <dd>{profile.community}</dd>
              </div>
            </dl>

            <div className="mt-6">
              <h2 className="font-serif text-xl font-semibold">About</h2>
              <p className="mt-2">{profile.about}</p>
            </div>

            <div className="mt-6">
              <a
                className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-primary-foreground"
                href="/auth/signup"
              >
                Express Interest
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
