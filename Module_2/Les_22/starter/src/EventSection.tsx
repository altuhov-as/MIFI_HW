// Компонент-обёртка должен вывести вложенное содержимое через children.

import type { ReactNode } from "react"

interface EventSectionProps {
    title: string
    children: ReactNode
}

export default function EventSection({ title, children }: EventSectionProps) {
    return (
        <section>
            <h2>{title}</h2>
            {children}
        </section>
    )
}
