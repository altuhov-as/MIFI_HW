type ReleaseStatus = "draft" | "published"

interface ReleaseCard {
  title: string
  status: ReleaseStatus
  note?: string
}

const release: ReleaseCard = {
  status: "draft",
}

const nextStatus: ReleaseStatus = "urgent"

function normalizeReleaseId(id: string | number): string {
  return id.toUpperCase()
}

console.log(`${release.status} | ${release.title}`)
console.log(nextStatus)
console.log(normalizeReleaseId("rel-9"))
console.log(normalizeReleaseId(9))
