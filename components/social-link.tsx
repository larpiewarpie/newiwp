export default function SocialLink({
  label,
  description,
}: {
  label: string
  description: string
}) {
  return (
    <div className="flex items-center">
      <div className="w-1 h-1 bg-neutral-400 rounded-full mr-2"></div>
      <span className="text-white">{label}</span>
      <span className="text-neutral-400 ml-2">{description}</span>
    </div>
  )
}
