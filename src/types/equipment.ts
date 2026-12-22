export interface EquipmentCategory {
  id: number
  name: string
}

export interface Equipment {
  id: number
  name: string
  producer: string
  productionDate: string
  serialNumber: string
  active: boolean
  categories: EquipmentCategory[]
  imagePath: string
}

export interface EquipmentFormData {
  name: string
  producer: string
  productionDate: string
  serialNumber: string
  active: boolean
  categoryIds: number[]
}
