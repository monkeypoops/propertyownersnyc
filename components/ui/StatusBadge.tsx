const STYLES: Record<string, string> = {
  pending: 'bg-yellow-50 text-yellow-700',
  under_review: 'bg-blue-50 text-blue-700',
  approved: 'bg-success-bg text-success',
  rejected: 'bg-red-50 text-red-700',
  withdrawn: 'bg-gray-100 text-gray-600',
  open: 'bg-yellow-50 text-yellow-700',
  in_progress: 'bg-blue-50 text-blue-700',
  resolved: 'bg-success-bg text-success',
  closed: 'bg-gray-100 text-gray-600',
  active: 'bg-success-bg text-success',
  rented: 'bg-gray-100 text-gray-600',
  inactive: 'bg-red-50 text-red-700',
  due: 'bg-yellow-50 text-yellow-700',
  paid: 'bg-success-bg text-success',
  overdue: 'bg-red-50 text-red-700',
}

export function StatusBadge({ status }: { status: string }) {
  const label = status.replace(/_/g, ' ')
  return (
    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${STYLES[status] ?? 'bg-gray-100 text-gray-600'}`}>
      {label}
    </span>
  )
}
