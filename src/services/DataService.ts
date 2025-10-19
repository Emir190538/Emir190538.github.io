import { v4 as uuidv4 } from 'uuid'
import { Driver, Guest, Hotel, PickupRequest } from '../types'

class DataService {
  private drivers: Driver[] = []
  private guests: Guest[] = []
  private hotels: Hotel[] = []
  private pickupRequests: PickupRequest[] = []
  private currentDriverId: string | null = null

  // Drivers
  addDriver(name: string, phone: string, carNumber: string): Driver {
    const driver: Driver = {
      id: uuidv4(),
      name,
      phone,
      carNumber
    }
    this.drivers.push(driver)
    this.saveToLocalStorage()
    return driver
  }

  getAllDrivers(): Driver[] {
    return [...this.drivers]
  }

  setCurrentDriver(driverId: string | null) {
    this.currentDriverId = driverId
    localStorage.setItem('currentDriverId', driverId || '')
  }

  getCurrentDriver(): string | null {
    return this.currentDriverId
  }

  // Guests
  addGuest(fullName: string, controlPerson: string): Guest {
    const guest: Guest = {
      id: uuidv4(),
      fullName,
      controlPerson
    }
    this.guests.push(guest)
    this.saveToLocalStorage()
    return guest
  }

  // Hotels
  addHotel(name: string, address: string = ''): Hotel {
    const hotel: Hotel = {
      id: uuidv4(),
      name,
      address
    }
    this.hotels.push(hotel)
    this.saveToLocalStorage()
    return hotel
  }

  // Pickup Requests
  createGuestRequest(
    guestFullName: string,
    controlPerson: string,
    hotelName: string | null,
    pickupEpochMs: number
  ) {
    // Create guest
    const guest = this.addGuest(guestFullName, controlPerson)

    // Create hotel if specified
    let hotel: Hotel | undefined
    if (hotelName && hotelName.trim()) {
      hotel = this.addHotel(hotelName)
    }

    // Create pickup request
    const request: PickupRequest = {
      id: uuidv4(),
      guestId: guest.id,
      hotelId: hotel?.id,
      createdAtEpochMs: Date.now(),
      assignedDriverId: undefined,
      pickupDateEpochMs: pickupEpochMs,
      guest,
      hotel
    }

    this.pickupRequests.push(request)
    this.saveToLocalStorage()
  }

  getQueue(): PickupRequest[] {
    return this.pickupRequests
      .filter(req => !req.assignedDriverId)
      .sort((a, b) => a.createdAtEpochMs - b.createdAtEpochMs)
      .map(req => ({
        ...req,
        guest: this.guests.find(g => g.id === req.guestId),
        hotel: req.hotelId ? this.hotels.find(h => h.id === req.hotelId) : undefined
      }))
  }

  getRequestsForDriver(driverId: string): PickupRequest[] {
    return this.pickupRequests
      .filter(req => req.assignedDriverId === driverId)
      .sort((a, b) => a.pickupDateEpochMs - b.pickupDateEpochMs)
      .map(req => ({
        ...req,
        guest: this.guests.find(g => g.id === req.guestId),
        hotel: req.hotelId ? this.hotels.find(h => h.id === req.hotelId) : undefined,
        assignedDriver: this.drivers.find(d => d.id === req.assignedDriverId)
      }))
  }

  takeRequest(requestId: string, driverId: string) {
    const request = this.pickupRequests.find(req => req.id === requestId)
    if (request) {
      request.assignedDriverId = driverId
      this.saveToLocalStorage()
    }
  }

  releaseRequest(requestId: string) {
    const request = this.pickupRequests.find(req => req.id === requestId)
    if (request) {
      request.assignedDriverId = undefined
      this.saveToLocalStorage()
    }
  }

  completeRequest(requestId: string) {
    // Удаляем заказ из списка активных (переводим в завершенные)
    const requestIndex = this.pickupRequests.findIndex(req => req.id === requestId)
    if (requestIndex !== -1) {
      this.pickupRequests.splice(requestIndex, 1)
      this.saveToLocalStorage()
    }
  }

  // Local Storage
  private saveToLocalStorage() {
    localStorage.setItem('drivers', JSON.stringify(this.drivers))
    localStorage.setItem('guests', JSON.stringify(this.guests))
    localStorage.setItem('hotels', JSON.stringify(this.hotels))
    localStorage.setItem('pickupRequests', JSON.stringify(this.pickupRequests))
  }

  loadFromLocalStorage() {
    try {
      const driversData = localStorage.getItem('drivers')
      if (driversData) this.drivers = JSON.parse(driversData)

      const guestsData = localStorage.getItem('guests')
      if (guestsData) this.guests = JSON.parse(guestsData)

      const hotelsData = localStorage.getItem('hotels')
      if (hotelsData) this.hotels = JSON.parse(hotelsData)

      const requestsData = localStorage.getItem('pickupRequests')
      if (requestsData) this.pickupRequests = JSON.parse(requestsData)

      const currentDriver = localStorage.getItem('currentDriverId')
      this.currentDriverId = currentDriver || null
    } catch (error) {
      console.error('Error loading data from localStorage:', error)
    }
  }
}

export default new DataService()
