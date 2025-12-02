"use client"

import { useState } from "react"
import { Search, User, Key, Hash, AlertCircle, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface UserData {
  nis: string
  nama: string
  username: string
  password: string
}

export default function Home() {
  const [nis, setNis] = useState("")
  const [userData, setUserData] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [copiedField, setCopiedField] = useState<string | null>(null)

  const handleSearch = async () => {
    if (!nis.trim()) {
      setError("Silakan masukkan NIS")
      return
    }

    setLoading(true)
    setError("")
    setUserData(null)

    try {
      const response = await fetch(`/api/search?nis=${encodeURIComponent(nis)}`)
      const data = await response.json()

      if (response.ok && data.user) {
        setUserData(data.user)
      } else {
        setError(data.error || "Data tidak ditemukan")
      }
    } catch (err) {
      setError("Terjadi kesalahan saat mencari data")
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 sm:p-6 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mb-4 shadow-lg">
            <Search className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Pencarian Data Siswa</h1>
          <p className="text-gray-600 text-sm sm:text-base">Masukkan NIS untuk mencari username dan password</p>
        </div>

        {/* Search Card */}
        <Card className="shadow-xl border-0 mb-6">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-xl sm:text-2xl">Cari Data</CardTitle>
            <CardDescription>Masukkan Nomor Induk Siswa (NIS)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Contoh: 12345"
                  value={nis}
                  onChange={(e) => setNis(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  className="pl-10 h-12 text-base"
                />
              </div>
              <Button
                onClick={handleSearch}
                disabled={loading}
                className="h-12 px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Mencari...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Search className="w-5 h-5" />
                    Cari
                  </span>
                )}
              </Button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Result Card */}
        {userData && (
          <Card className="shadow-xl border-0 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="h-2 bg-gradient-to-r from-blue-600 to-purple-600" />
            <CardHeader className="bg-gradient-to-br from-blue-50 to-purple-50">
              <CardTitle className="text-xl sm:text-2xl flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-600" />
                Data Ditemukan
              </CardTitle>
              <CardDescription>Informasi lengkap akun siswa</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              {/* NIS */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600 flex items-center gap-2">
                  <Hash className="w-4 h-4" />
                  NIS
                </label>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-lg font-semibold text-gray-900">{userData.nis}</p>
                </div>
              </div>

              {/* Nama */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Nama Lengkap
                </label>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-lg font-semibold text-gray-900">{userData.nama}</p>
                </div>
              </div>

              {/* Username */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Username
                </label>
                <div className="flex gap-2">
                  <div className="flex-1 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-lg font-mono font-semibold text-blue-900 break-all">{userData.username}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-auto px-4 bg-transparent"
                    onClick={() => handleCopy(userData.username, "username")}
                  >
                    {copiedField === "username" ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <span className="text-xs font-medium">Salin</span>
                    )}
                  </Button>
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600 flex items-center gap-2">
                  <Key className="w-4 h-4" />
                  Password
                </label>
                <div className="flex gap-2">
                  <div className="flex-1 p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <p className="text-lg font-mono font-semibold text-purple-900 break-all">{userData.password}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-auto px-4 bg-transparent"
                    onClick={() => handleCopy(userData.password, "password")}
                  >
                    {copiedField === "password" ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <span className="text-xs font-medium">Salin</span>
                    )}
                  </Button>
                </div>
              </div>

              {/* Info Footer */}
              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                  💡 Klik tombol "Salin" untuk menyalin username atau password
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">Pastikan NIS yang dimasukkan sesuai dengan data yang tersedia</p>
        </div>
      </div>
    </div>
  )
}
