import { NavLinks } from "@/components/nav-links"
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible"

export function NavMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  return (
    <Collapsible
      open={isOpen}
      className="absolute top-full right-0 left-0 z-50"
    >
      <CollapsibleContent
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) {
            onClose()
          }
        }}
        className={`${
          isOpen ? "border-t-2 border-t-sidebar-primary" : ""
        } bg-background/80 backdrop-blur-xl`}
      >
        <NavLinks />
      </CollapsibleContent>
    </Collapsible>
  )
}
