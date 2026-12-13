export function HeaderFields({ headers = [] }) {
  return (
    <div className="space-y-2">
      {headers.map((header, i) => (
        <div key={i} className="flex items-center gap-4 text-sm">
          <span className="font-medium">{header.name}</span>
          <span className="text-muted-foreground truncate">{header.value}</span>
        </div>
      ))}
      {headers.length === 0 && (
        <p className="text-sm text-muted-foreground">No headers found</p>
      )}
    </div>
  )
}

export default HeaderFields
