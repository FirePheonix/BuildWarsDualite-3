import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Profile } from "@/lib/mock-profiles"

export function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="p-0">
        <div className="relative aspect-[3/4] w-full">
          <Image
            src={profile.photo || "/placeholder.svg?height=320&width=240&query=portrait"}
            alt={`${profile.name} photo`}
            fill
            className="object-cover"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <h3 className="font-serif text-lg font-semibold">{profile.name}</h3>
        <p className="text-sm text-muted-foreground">
          {profile.age} yrs • {profile.height}
        </p>
        <p className="mt-1 text-sm">{profile.location}</p>
        <p className="mt-1 text-sm">
          {profile.education} • {profile.profession}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full">
          <a href={`/profile/${profile.id}`}>View Profile</a>
        </Button>
      </CardFooter>
    </Card>
  )
}
