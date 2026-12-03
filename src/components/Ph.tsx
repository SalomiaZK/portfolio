// Met en évidence les placeholders "[…]" pour qu'ils ne passent pas inaperçus.
export function Ph({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\[[^\]]+\])/).map((part, i) =>
        part.startsWith('[') ? <mark key={i} className="ph">{part}</mark> : part,
      )}
    </>
  )
}
