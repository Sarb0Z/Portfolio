import { Opening, TextLink } from '@/components/design'

export default function NotFound() {
  return (
    <>
      <Opening title="No such collection" />
      <div className="mt-7">
        <TextLink href="/bookmarks">All bookmarks</TextLink>
      </div>
    </>
  )
}
