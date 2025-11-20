export default function TechItem({
  name,
  icon,
}: {
  name: string
  icon: string
}) {
  return (
    <div className="tech-item">
      <span className="text-xl">{icon}</span>
      <span className="text-sm">{name}</span>
    </div>
  )
}
