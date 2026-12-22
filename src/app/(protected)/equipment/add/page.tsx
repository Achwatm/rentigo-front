import EquipmentForm from '@/components/equipment/EquipmentForm'

export default function AddEquipmentPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Dodaj sprzęt</h1>
      <p className="mt-1 text-sm text-white/40">Wypełnij formularz, aby dodać nowy element.</p>

      <div className="mt-8 max-w-lg">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
          <EquipmentForm mode="add" />
        </div>
      </div>
    </div>
  )
}
