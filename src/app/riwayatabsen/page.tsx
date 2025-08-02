"use client"

import { useEffect, useState } from "react"
import axios from "axios"

import ModalDetails from "@/components/precenseHistoryComponent/modalDetails"
import SelectMonth from "@/components/precenseHistoryComponent/selectMonth"
import SelectYear from "@/components/precenseHistoryComponent/selectYear"

const RiwayatAbsen = () => {
    const [data, setData] = useState<any[]>([])
    const [month, setMonth] = useState<{ value: string; label: string } | null>(null)
    const [year, setYear] = useState<{ value: string; label: string } | null>(null)
    const [loading, setLoading] = useState(true)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedItem, setSelectedItem] = useState<any | null>(null)

    // Keterangan
    const [keterangan, setKeterangan] = useState('');
    const [message, setMessage] = useState('');


    // 
    useEffect(() => {
        if (selectedItem) {
            setKeterangan(selectedItem.keterangan || '');
            setMessage('');
        }
    }, [selectedItem]);


    const fetchData = async (filterMonth?: string, filterYear?: string) => {
        try {
            setLoading(true)

            const params = new URLSearchParams()
            params.append("username", "normansyf")
            if (filterMonth) params.append("month", filterMonth)
            if (filterYear) params.append("year", filterYear)

            const url = `http://localhost:8080/precense?${params.toString()}`
            const response = await axios.get(url)

            setData(response.data.data.presence_history || [])
        } catch (error) {
            console.error("Error fetching data:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleMonthChange = (selectedOption: { value: string; label: string } | null) => {
        setMonth(selectedOption)
        fetchData(selectedOption?.value, year?.value)
    }

    const handleYearChange = (selectedOption: { value: string; label: string } | null) => {
        setYear(selectedOption)
        fetchData(month?.value, selectedOption?.value)
    }


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!selectedItem?.id) {
            setMessage("ID tidak ditemukan. Tidak bisa menyimpan.");
            return;
        }

        console.log("MENGIRIM:", {
            id: selectedItem.id,
            keterangan,
        });

        setLoading(true);
        setMessage('');

        try {
            const response = await fetch('http://localhost:8080/precense/update', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: selectedItem.id,
                    keterangan,
                }),
            });

            if (!response.ok) {
                const errMsg = await response.text();
                console.error('Gagal menyimpan:', errMsg);
                throw new Error(`Gagal menyimpan: ${errMsg}`);
            }

            const result = await response.json();

            setMessage('Keterangan berhasil disimpan!');
            console.log("RESPON BACKEND:", result);

            // Update data state setelah berhasil
            setData(prev =>
                prev.map(item =>
                    item.id === selectedItem.id ? { ...item, keterangan } : item
                )
            );
        } catch (err) {
            setMessage('Terjadi kesalahan saat menyimpan');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="max-h-full bg-slate-800 text-slate-200 min-h-screen p-4">
            <h1 className="text-xl font-bold mb-4">Riwayat Absen</h1>

            <div className="grid grid-cols-2 gap-2 mb-4">
                <div>
                    <label className="text-slate-200 text-md font-bold">Filter Bulan</label>
                    <SelectMonth value={month} onChange={handleMonthChange} />
                </div>
                <div>
                    <label className="text-slate-200 text-md font-bold">Filter Tahun</label>
                    <SelectYear value={year} onChange={handleYearChange} />
                </div>
            </div>

            {!loading && data.length === 0 && (
                <p className="text-center text-red-400 mb-4">
                    Presensi bulan ini tidak ditemukan
                </p>
            )}

            {loading ? (
                <p>Loading...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {data.map((item, idx) => (
                        <div
                            key={idx}
                            className="bg-slate-600 rounded-xl shadow-md p-4 text-slate-200"
                        >
                            {new Date(item.tanggal).toLocaleDateString("id-ID", {
                                weekday: "long",
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}
                            <p><strong>Jam Masuk:</strong> {item.jam_masuk}</p>
                            <p><strong>Jam Pulang:</strong> {item.jam_pulang}</p>
                            <p><strong>Status:</strong> {item.status}</p>

                            <button
                                onClick={() => {
                                    setSelectedItem(item)
                                    setIsModalOpen(true)
                                }}
                                className="mt-2 px-4 py-1 bg-slate-700 text-white rounded hover:bg-gray-900 w-64 border border-slate-400"
                            >
                                Details
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal hanya dirender satu kali di luar map */}
            <ModalDetails isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                {selectedItem && (
                    <div className="space-y-4">
                        {/* Header */}
                        <div className="text-center border-b border-slate-200 pb-3">
                            <h2 className="text-xl font-bold text-slate-800 mb-2">Detail Presensi</h2>
                            <div className="text-sm font-medium text-slate-600 bg-slate-100 rounded px-3 py-1">
                                {new Date(selectedItem.tanggal).toLocaleDateString("id-ID", {
                                    weekday: "long",
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                })}
                            </div>
                        </div>

                        {/* Time Information */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-slate-100 rounded p-3">
                                <p className="text-xs text-slate-600 font-medium">Jam Masuk</p>
                                <p className="text-sm font-semibold text-slate-800 mt-1">
                                    {selectedItem.jam_masuk || "Belum absen"}
                                </p>
                            </div>

                            <div className="bg-slate-100 rounded p-3">
                                <p className="text-xs text-slate-600 font-medium">Jam Pulang</p>
                                <p className="text-sm font-semibold text-slate-800 mt-1">
                                    {selectedItem.jam_pulang || "Belum absen"}
                                </p>
                            </div>
                        </div>

                        {/* Status */}
                        <div className="bg-slate-100 rounded p-3">
                            <p className="text-xs text-slate-600 font-medium">Status</p>
                            <p className={`text-sm font-semibold mt-1 inline-block px-2 py-1 rounded text-xs ${selectedItem.status === 'Hadir'
                                ? 'bg-slate-200 text-slate-800'
                                : selectedItem.status === 'Terlambat'
                                    ? 'bg-slate-300 text-slate-800'
                                    : selectedItem.status === 'Alpha'
                                        ? 'bg-slate-400 text-slate-800'
                                        : 'bg-slate-200 text-slate-800'
                                }`}>
                                {selectedItem.status}
                            </p>
                        </div>

                        {/* Location Information */}
                        <div className="space-y-2">
                            <div className="bg-slate-100 rounded p-3">
                                <p className="text-xs text-slate-600 font-medium">Lokasi Masuk</p>
                                <p className="text-sm text-slate-800 mt-1 break-words">
                                    {selectedItem.lokasi_masuk || "Tidak ada data lokasi"}
                                </p>
                            </div>

                            <div className="bg-slate-100 rounded p-3">
                                <p className="text-xs text-slate-600 font-medium">Lokasi Pulang</p>
                                <p className="text-sm text-slate-800 mt-1 break-words">
                                    {selectedItem.lokasi_pulang || "Tidak ada data lokasi"}
                                </p>
                            </div>
                        </div>

                        {/* Pictures Section */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-semibold text-slate-800 border-b border-slate-200 pb-1">Foto Presensi</h3>

                            <div className="grid grid-cols-2 gap-3">
                                {/* Picture In */}
                                <div className="bg-slate-100 rounded p-3">
                                    <p className="font-medium text-slate-700 mb-2 text-xs">Foto Masuk</p>
                                    {selectedItem.picture_in ? (
                                        <div className="space-y-1">
                                            <img
                                                src={selectedItem.picture_in}
                                                alt="Foto saat masuk"
                                                className="w-full h-20 object-cover rounded border border-slate-200 cursor-pointer hover:opacity-80"
                                                onClick={() => window.open(selectedItem.picture_in, '_blank')}
                                            />
                                            <p className="text-xs text-slate-500 text-center">Klik untuk memperbesar</p>
                                        </div>
                                    ) : (
                                        <div className="h-20 bg-slate-200 rounded flex items-center justify-center text-slate-500">
                                            <span className="text-xs">Tidak ada foto</span>
                                        </div>
                                    )}
                                </div>

                                {/* Picture Out */}
                                <div className="bg-slate-100 rounded p-3">
                                    <p className="font-medium text-slate-700 mb-2 text-xs">Foto Pulang</p>
                                    {selectedItem.picture_out ? (
                                        <div className="space-y-1">
                                            <img
                                                src={selectedItem.picture_out}
                                                alt="Foto saat pulang"
                                                className="w-full h-20 object-cover rounded border border-slate-200 cursor-pointer hover:opacity-80"
                                                onClick={() => window.open(selectedItem.picture_out, '_blank')}
                                            />
                                            <p className="text-xs text-slate-500 text-center">Klik untuk memperbesar</p>
                                        </div>
                                    ) : (
                                        <div className="h-20 bg-slate-200 rounded flex items-center justify-center text-slate-500">
                                            <span className="text-xs">Tidak ada foto</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Keterangan */}
                        {selectedItem && (
                            <form onSubmit={handleSubmit} className="bg-slate-100 rounded p-3 space-y-2 mt-2">
                                <p className="text-xs text-slate-600 font-medium">Keterangan</p>
                                <textarea
                                    className="text-sm text-slate-800 mt-1 p-2 w-full rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    rows={3}
                                    value={keterangan}
                                    onChange={(e) => setKeterangan(e.target.value)}
                                />
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {loading ? 'Menyimpan...' : 'Simpan'}
                                </button>
                                {message && <p className="text-sm text-green-600">{message}</p>}
                            </form>

                        )}
                    </div>
                )}
            </ModalDetails>
        </div>
    )
}

export default RiwayatAbsen
