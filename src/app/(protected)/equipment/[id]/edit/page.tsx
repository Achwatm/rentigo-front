import EquipmentForm from '@/components/equipment/EquipmentForm'

interface EditEquipmentPageProps {
  params: Promise<{ id: string }>
}

export default async function EditEquipmentPage({ params }: EditEquipmentPageProps) {
  const { id } = await params
  const equipmentId = Number(id)

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Edytuj sprzęt</h1>
      <p className="mt-1 text-sm text-white/40">Zaktualizuj dane wybranego elementu.</p>

      <div className="mt-8 max-w-lg">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
          <EquipmentForm mode="edit" equipmentId={equipmentId} />
        </div>
      </div>
    </div>
  )
}
