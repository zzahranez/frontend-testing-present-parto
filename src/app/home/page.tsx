"use client";

import { useState, useEffect } from 'react';
import Spinner from '@/components/Spinner';
import Loading from '@/components/Loading';
import KalenderMingguan from "@/components/KalenderMingguan";
import { DataUsers } from '@/types/user';
import axios from 'axios';

import { 
  Clock, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Timer,
  User,
  Sun,
  Moon,
  TrendingUp,
  Activity
} from 'lucide-react';
export default function App() {
  const [datausers, setData] = useState<DataUsers| null>(null)
  const [spinner, setSpinner] = useState(true)
  //Tangkap Data
   useEffect(() => {

    localStorage.setItem('token', 'eyJhbGciOiJIUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICI3YmU5YTYwOC03YmU5LTRlOWYtYjFjNy1jMjk2NDdmMjU3NmEifQ.eyJleHAiOjE4MzkyNTA1NDMsImlhdCI6MTc1Mjg1MDU0MywianRpIjoiZDM0ZWVlYmUtYjE2NS00MzdkLWI5YmUtNjQ3MjBlNGZjNjcyIiwiaXNzIjoiaHR0cHM6Ly9iZXRhLnNzby5wYXJ0by5pZC9hdXRoL3JlYWxtcy9NaXRyYXBhcnRvIiwiYXVkIjoiYWNjb3VudCIsInN1YiI6ImRhODRhOGRhLTgyMmEtNGQ5NS04MjYxLTc2MTg2MGE4OGRhZSIsInR5cCI6IkJlYXJlciIsImF6cCI6Im1pdHJhYXBwcyIsInNlc3Npb25fc3RhdGUiOiIzOTBlZWU2ZS0zMjk3LTQyZmEtOWE4Yy0yMDQ4MDk5YWI4ODciLCJhY3IiOiIxIiwiYWxsb3dlZC1vcmlnaW5zIjpbIioiXSwicmVhbG1fYWNjZXNzIjp7InJvbGVzIjpbIm9mZmxpbmVfYWNjZXNzIiwia2FyeWF3YW5fcm9sZSIsImRlZmF1bHQtcm9sZXMtbWl0cmFwYXJ0byIsInVtYV9hdXRob3JpemF0aW9uIl19LCJyZXNvdXJjZV9hY2Nlc3MiOnsiYWNjb3VudCI6eyJyb2xlcyI6WyJtYW5hZ2UtYWNjb3VudCIsIm1hbmFnZS1hY2NvdW50LWxpbmtzIiwidmlldy1wcm9maWxlIl19fSwic2NvcGUiOiJlbWFpbCBwcm9maWxlIiwic2lkIjoiMzkwZWVlNmUtMzI5Ny00MmZhLTlhOGMtMjA0ODA5OWFiODg3IiwiZW1haWxfdmVyaWZpZWQiOmZhbHNlLCJuYW1lIjoiRW1tYSBBYnNlbiIsInByZWZlcnJlZF91c2VybmFtZSI6ImVtbWEiLCJnaXZlbl9uYW1lIjoiRW1tYSIsImZhbWlseV9uYW1lIjoiQWJzZW4iLCJlbWFpbCI6ImVtbWFAZ21haWwuY29tIn0.IagpIKvC3RrAk4I9la3mpG6iWK-QKnMwGwro2yFgdZA');
    const fetchData = async () => {
      const url = "http://localhost:8080/home";
      let token = localStorage.getItem('token')
      console.log("Token:", token)
      try {
        const response = await axios.get(url, {
            headers:{
              Authorization : `Bearer ${token}`
            }
        });
        setData(response.data.data);
      } catch (err) {
        console.error("Gagal ambil data:", err);
      } finally {
        setSpinner(false);
      }
    };
    fetchData();
  }, []);


  //Loading spinner
  if (spinner) return <Spinner />

  return (
    <>
      <div className="min-h-screen bg-gray-900 text-white font-sans">
      {/* Header dengan gradient dan animasi */}
      <header className="bg-gradient-to-r from-green-700 via-green-600 to-green-700 px-6 py-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-white/5 backdrop-blur-sm"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-2 rounded-full">
                <User className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-green-100 text-sm flex items-center">
                  <Sun className="h-4 w-4 mr-1" />
                  Selamat Pagi
                </p>
                <h1 className="text-2xl font-bold text-white">
                  {datausers ? datausers.user_name : <Spinner />}
                </h1>
              </div>
            </div>
            
            <div className="text-right">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="flex items-center justify-between mb-2">
                  <Sun className="h-4 w-4 text-yellow-300" />
                  <span className="text-xs text-green-100">Presensi Pagi</span>
                </div>
                <p className="text-white font-bold text-lg">
                  {datausers ? datausers.presence_today.pagi : <Loading/>}
                </p>
                
                <div className="flex items-center justify-between mt-3 mb-2">
                  <Moon className="h-4 w-4 text-blue-300" />
                  <span className="text-xs text-green-100">Presensi Sore</span>
                </div>
                <p className="text-white font-bold text-lg">
                  {datausers ? datausers.presence_today.sore : <Loading/>}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="px-4 space-y-6 mt-6 pb-24">
        {/* Kalender dengan design card yang lebih menarik */}
        <KalenderMingguan />

        {/* Ringkasan Bulanan dengan card yang lebih modern */}
        <section>
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 shadow-xl border border-gray-700">
            <div className="flex items-center mb-4">
              <TrendingUp className="h-5 w-5 text-yellow-400 mr-2" />
              <h2 className="font-bold text-lg">
                Presensi Bulan <span className="text-yellow-400">Juli</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-xl shadow-lg border border-green-400/20">
                <div className="flex items-center justify-between">
                  <CheckCircle className="h-8 w-8 text-white" />
                  <div className="text-right">
                    <p className="text-green-100 text-sm">Hadir</p>
                    <p className="text-2xl font-bold text-white">
                      {datausers ? datausers.monthly_summary.hadir : <Loading/>}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-red-500 to-red-600 p-4 rounded-xl shadow-lg border border-red-400/20">
                <div className="flex items-center justify-between">
                  <XCircle className="h-8 w-8 text-white" />
                  <div className="text-right">
                    <p className="text-red-100 text-sm">Tidak Hadir</p>
                    <p className="text-2xl font-bold text-white">
                      {datausers ? datausers.monthly_summary.tidak_hadir : <Loading/>}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-4 rounded-xl shadow-lg border border-yellow-400/20">
                <div className="flex items-center justify-between">
                  <AlertCircle className="h-8 w-8 text-yellow-900" />
                  <div className="text-right">
                    <p className="text-yellow-900 text-sm">Sakit</p>
                    <p className="text-2xl font-bold text-yellow-900">
                      {datausers ? datausers.monthly_summary.sakit : <Loading/>}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-4 rounded-xl shadow-lg border border-orange-400/20">
                <div className="flex items-center justify-between">
                  <Timer className="h-8 w-8 text-orange-900" />
                  <div className="text-right">
                    <p className="text-orange-900 text-sm">Terlambat</p>
                    <p className="text-2xl font-bold text-orange-900">
                      {datausers ? datausers.monthly_summary.terlambat : <Loading/>}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Riwayat dengan timeline design */}
        <section>
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 shadow-xl border border-gray-700">
            <div className="flex items-center mb-6">
              <Activity className="h-5 w-5 text-blue-400 mr-2" />
              <h2 className="font-bold text-lg">Riwayat Aktivitas</h2>
            </div>
            
            {!datausers?.last_week_activities ? (
              <div className="flex justify-center py-8">
                <Spinner />
              </div>
            ) : (
              <div className="space-y-4">
                {datausers.last_week_activities.map((activity, index) => (
                  <div key={index} className="relative">
                    {/* Timeline line */}
                    {index !== datausers.last_week_activities.length - 1 && (
                      <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-600"></div>
                    )}
                    
                    <div className="flex items-start space-x-4">
                      <div className="bg-green-500 rounded-full p-2 shadow-lg">
                        <Calendar className="h-4 w-4 text-white" />
                      </div>
                      
                      <div className="flex-1 bg-gray-700/50 rounded-xl p-4 border border-gray-600">
                        <h3 className="font-bold text-green-400 mb-3">
                          {new Date(activity.tanggal).toLocaleDateString("id-ID", {
                            weekday: "long", day: "numeric", month: "long"
                          })}
                        </h3>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center space-x-2">
                            <Clock className="h-4 w-4 text-blue-400" />
                            <span className="text-gray-300">Jam Masuk:</span>
                            <span className="font-bold text-white">{activity.jam_masuk}</span>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Clock className="h-4 w-4 text-purple-400" />
                            <span className="text-gray-300">Jam Pulang:</span>
                            <span className="font-bold text-white">{activity.jam_pulang}</span>
                          </div>
                        </div>
                        
                        <div className="mt-3 flex items-center space-x-2">
                          <Timer className="h-4 w-4 text-orange-400" />
                          <span className={`font-bold px-3 py-1 rounded-full text-xs ${
                            activity.status === "Tepat Waktu" 
                              ? "bg-green-500/20 text-green-400 border border-green-500/30"
                              : "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                          }`}>
                            {activity.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Bottom Navigation placeholder */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gray-800/95 backdrop-blur-sm border-t border-gray-700 py-4 px-4">
        <div className="flex justify-center">
          
        </div>
      </nav>
    </div>




    </>
  );
}

