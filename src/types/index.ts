export interface Driver {
  id: string
  name: string
  phone: string
  carNumber: string
}

export interface Guest {
  id: string
  fullName: string
  controlPerson: string
}

export interface Hotel {
  id: string
  name: string
  address: string
}

export interface PickupRequest {
  id: string
  guestId: string
  hotelId?: string
  createdAtEpochMs: number
  assignedDriverId?: string
  pickupDateEpochMs: number
  guest?: Guest
  hotel?: Hotel
  assignedDriver?: Driver
}
