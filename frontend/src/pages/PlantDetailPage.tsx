import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { createOrder, fetchPlant, PlantDetail } from '../services/api'

export default function PlantDetailPage() {
  const { id } = useParams()
  const [plant, setPlant] = useState<PlantDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!id) return
    fetchPlant(Number(id)).then((d) => { setPlant(d); setLoading(false) })
  }, [id])

  async function submitOrder(e: React.FormEvent) {
    e.preventDefault()
    if (!id) return
    await createOrder({ plant_id: Number(id), customer_name: name, phone, address })
    setSuccess('✅ Your order has been placed successfully. Our team will contact you soon.')
    setName(''); setPhone(''); setAddress('')
  }

  if (loading) return <div className="max-w-5xl mx-auto p-4">Loading...</div>
  if (!plant) return <div className="max-w-5xl mx-auto p-4">Not found</div>

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <img src={plant.main_image} alt={plant.name} className="w-full h-96 object-cover rounded-xl shadow-soft" />
          {plant.additional_images && plant.additional_images.length > 0 && (
            <div className="grid grid-cols-3 gap-3 mt-3">
              {plant.additional_images.map((img, idx) => (
                <img key={idx} src={img} className="w-full h-28 object-cover rounded-lg" />
              ))}
            </div>
          )}
        </div>
        <div>
          <h1 className="text-3xl font-semibold">{plant.name}</h1>
          <div className="text-2xl text-primary font-bold mt-2">${plant.price.toFixed(2)}</div>
          <p className="text-gray-600 mt-4">{plant.description}</p>

          <form onSubmit={submitOrder} className="mt-6 bg-white rounded-xl p-4 shadow-soft space-y-3">
            <div className="text-lg font-medium">Order Form</div>
            <input className="w-full border rounded-lg p-2" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <input className="w-full border rounded-lg p-2" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            <textarea className="w-full border rounded-lg p-2" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} required />
            <button className="bg-primary text-white rounded-lg px-4 py-2 hover:opacity-90 transition">Buy Now</button>
            {success && <div className="text-green-600 mt-2">{success}</div>}
          </form>
        </div>
      </div>
    </div>
  )
}


